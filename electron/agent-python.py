"""Short-lived calculation worker. No shell, network or model credentials."""
import sys, os, json, pathlib, io, csv, math, statistics, datetime, decimal, re
import collections, itertools, functools, operator, heapq, bisect, pprint, hashlib
import random, copy, array, numbers, fractions, typing

job=json.load(sys.stdin)
root=pathlib.Path(job['root']).resolve()
python_root=pathlib.Path(sys.executable).parent.resolve()
allowed={'sys','json','pathlib','io','csv','math','statistics','datetime','decimal','re',
         'collections','itertools','functools','operator','heapq','bisect','pprint',
         'hashlib','random','copy','array','numbers','fractions','typing','time'}
original_import=__import__

# Bound this process on Windows; no lasting OS or parent-process setting changes.
if os.name=='nt':
    import ctypes
    from ctypes import wintypes
    class Basic(ctypes.Structure):
        _fields_=[('PerProcessUserTimeLimit',ctypes.c_longlong),('PerJobUserTimeLimit',ctypes.c_longlong),('LimitFlags',wintypes.DWORD),('MinimumWorkingSetSize',ctypes.c_size_t),('MaximumWorkingSetSize',ctypes.c_size_t),('ActiveProcessLimit',wintypes.DWORD),('Affinity',ctypes.c_size_t),('PriorityClass',wintypes.DWORD),('SchedulingClass',wintypes.DWORD)]
    class IO(ctypes.Structure):
        _fields_=[(k,ctypes.c_ulonglong) for k in ['ReadOperationCount','WriteOperationCount','OtherOperationCount','ReadTransferCount','WriteTransferCount','OtherTransferCount']]
    class Extended(ctypes.Structure):
        _fields_=[('BasicLimitInformation',Basic),('IoInfo',IO),('ProcessMemoryLimit',ctypes.c_size_t),('JobMemoryLimit',ctypes.c_size_t),('PeakProcessMemoryUsed',ctypes.c_size_t),('PeakJobMemoryUsed',ctypes.c_size_t)]
    kernel=ctypes.WinDLL('kernel32',use_last_error=True)
    kernel.CreateJobObjectW.restype=wintypes.HANDLE
    kernel.CreateJobObjectW.argtypes=[ctypes.c_void_p,wintypes.LPCWSTR]
    kernel.SetInformationJobObject.argtypes=[wintypes.HANDLE,ctypes.c_int,ctypes.c_void_p,wintypes.DWORD]
    kernel.AssignProcessToJobObject.argtypes=[wintypes.HANDLE,wintypes.HANDLE]
    kernel.GetCurrentProcess.restype=wintypes.HANDLE
    handle=kernel.CreateJobObjectW(None,None)
    limits=Extended();limits.BasicLimitInformation.LimitFlags=0x100|0x2000
    limits.ProcessMemoryLimit=256*1024*1024
    if not handle or not kernel.SetInformationJobObject(handle,9,ctypes.byref(limits),ctypes.sizeof(limits)) or not kernel.AssignProcessToJobObject(handle,kernel.GetCurrentProcess()):
        raise RuntimeError('无法建立脚本资源限制，未执行脚本')

def inside(value,writing=False):
    if isinstance(value,int):
        if value not in (0,1,2):raise PermissionError('不支持外部文件描述符')
        return
    p=pathlib.Path(os.fsdecode(value)).resolve()
    if p.is_relative_to(root):return
    if not writing and p.is_relative_to(python_root):return
    raise PermissionError('文件只能位于助手工作目录')

def audit(event,args):
    if event=='open':
        mode=args[1] or '';flags=args[2] if isinstance(args[2],int) else 0
        writing=any(x in str(mode) for x in 'wax+') or bool(flags & (os.O_WRONLY|os.O_RDWR|os.O_CREAT|os.O_TRUNC))
        inside(args[0],writing)
    elif event.startswith(('socket.','subprocess.','ctypes.','winreg.')) or event in ('os.system','os.startfile','os.fork','os.forkpty','os.posix_spawn','os.exec','os.spawn','os.link','os.symlink'):
        raise PermissionError('辅助脚本不能启动程序、访问网络、注册表或建立链接')
    elif event in ('os.remove','os.rmdir','os.mkdir','os.chmod','os.truncate','os.utime','os.chdir','os.listdir','os.scandir'):
        inside(args[0] if args[0] is not None else root, event not in ('os.listdir','os.scandir'))
    elif event in ('os.rename','os.replace'):
        inside(args[0],True);inside(args[1],True)
    elif event=='import' and args[0].split('.')[0] not in allowed:
        raise ImportError('脚本只使用已提供的标准数据处理库')

def safe_import(name,*args,**kwargs):
    if name.split('.')[0] not in allowed:raise ImportError('脚本只使用标准数据处理库：'+name)
    return original_import(name,*args,**kwargs)

sys.addaudithook(audit)
os.chdir(root)
input_text=json.dumps(job.get('input',{}),ensure_ascii=False)
sys.stdin=io.StringIO(input_text)
import builtins
environment={'__name__':'__main__','__builtins__':{**vars(builtins),'__import__':safe_import},'INPUT':job.get('input',{})}
exec(compile(job['code'],'<assistant-script>','exec'),environment)
