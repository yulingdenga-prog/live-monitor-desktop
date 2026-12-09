---
name: data-workflow
description: 表格、数据计算、Python脚本、历史比较和可复跑的数据处理
---
# 数据与辅助脚本

工作文件使用当前店铺独立工作目录。lm_workspace_list/read/write管理相对路径文件；lm_python_run执行已保存的.py脚本。输入可通过全局INPUT或json.load(sys.stdin)读取；用print输出JSON结果。支持json、csv、math、statistics、datetime、decimal、re、collections、pathlib等标准数据处理库。

例：保存scripts/unit-price.py：

```python
import json
rows = INPUT['products']
out = []
for row in rows:
    grams = row.get('grams')
    price = row.get('price')
    out.append({**row, 'per500g': round(price * 500 / grams, 2) if isinstance(grams, (int, float)) and grams > 0 and isinstance(price, (int, float)) and price >= 0 else None})
print(json.dumps(out, ensure_ascii=False))
```

脚本仅处理输入和工作文件，无联网、系统程序或凭证访问。运行最长20秒，输出要精简；大表先筛选和汇总。需要网页资料时使用联网工具。计算失败就根据错误修复脚本再运行，不能假装算过。

成功且值得复用的脚本可通过skill_manage的write_file保存进某个技能的scripts目录。下次先skill_view读取方法或脚本，再用lm_python_run(path='技能目录/scripts/脚本.py',fromSkill=true,input={...})执行。技能中记下输入格式、适用条件和已经检查过的例子。
