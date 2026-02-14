export const roadmapData = {
  foundation: {
    title: "第一阶段：编程与数学基础",
    duration: "第1-4周",
    description: "掌握Python编程能力和必备数学基础，为后续学习打下坚实基础",
    color: "#10b981",
    items: [
      {
        id: 1,
        title: "Python编程基础",
        description: "Python语法、数据结构（列表、字典、元组、集合）、函数、面向对象编程、文件操作、异常处理、装饰器",
        videos: [
          { title: "黑马程序员 Python 零基础简直是救星", platform: "B站", url: "https://www.bilibili.com/video/BV1qW4y1a7fU", author: "黑马程序员" },

        ],
        resources: [
          { title: "Python官方文档（中文）", url: "https://docs.python.org/zh-cn/3/" },
          { title: "Python Cookbook", url: "https://python3-cookbook.readthedocs.io/zh-cn/latest/" },
          { title: "Leetcode Python练习", url: "https://leetcode.cn/" }
        ],
        status: "pending"
      },
      {
        id: 2,
        title: "数据处理与可视化",
        description: "NumPy数值计算、Pandas数据分析、Matplotlib/Seaborn数据可视化、Jupyter Notebook使用",
        videos: [
          { title: "黑马程序员 Python 全套 (含数据分析章节)", platform: "B站", url: "https://www.bilibili.com/video/BV1qW4y1a7fU", author: "黑马程序员" },
          { title: "戴师兄 SQL 零基础入门 (数据分析必备)", platform: "B站", url: "https://www.bilibili.com/video/BV1PJ411m7Lz", author: "未明学院" }
        ],
        resources: [
          { title: "NumPy中文文档", url: "https://www.numpy.org.cn/" },
          { title: "Pandas中文文档", url: "https://www.pypandas.cn/" },
          { title: "d2l.ai 数学基础", url: "https://zh.d2l.ai/chapter_preliminaries/index.html" }
        ],
        status: "pending"
      },
      {
        id: 3,
        title: "数学基础（线性代数 + 概率统计）",
        description: "矩阵运算、特征值分解、SVD、概率分布、贝叶斯定理、最大似然估计、梯度与优化基础",
        videos: [
          { title: "3Blue1Brown 线性代数的本质", platform: "B站", url: "https://www.bilibili.com/video/BV1ys411472E", author: "3Blue1Brown" },
          { title: "概率论与数理统计（浙大版）", platform: "B站", url: "https://www.bilibili.com/video/BV1ot411y7mU", author: "浙江大学" }
        ],
        resources: [
          { title: "Mathematics for Machine Learning", url: "https://mml-book.github.io/" },
          { title: "d2l.ai 预备知识", url: "https://zh.d2l.ai/chapter_preliminaries/index.html" }
        ],
        status: "pending"
      },
      {
        id: 4,
        title: "Git版本控制与开发环境",
        description: "Git基础命令、GitHub/Gitee使用、代码协作流程、VS Code / PyCharm配置、虚拟环境管理",
        videos: [
          { title: "GeekHour 一小时精通 Git", platform: "B站", url: "https://www.bilibili.com/video/BV1HM411377j", author: "GeekHour" }
        ],
        resources: [
          { title: "Git官方中文教程", url: "https://git-scm.com/book/zh/v2" },
          { title: "GitHub Skills", url: "https://skills.github.com/" }
        ],
        status: "pending"
      }
    ]
  },
  advanced: {
    title: "第二阶段：机器学习与深度学习基础",
    duration: "第5-10周",
    description: "系统学习机器学习理论和深度学习框架，理解AI算法原理与神经网络基础",
    color: "#f59e0b",
    items: [
      {
        id: 5,
        title: "机器学习理论",
        description: "监督学习、无监督学习、模型评估（交叉验证/ROC/AUC）、特征工程、偏差方差权衡、正则化",
        videos: [
          { title: "吴恩达机器学习2024 (精讲)", platform: "B站", url: "https://www.bilibili.com/video/BV1MckEY5EYM", author: "吴恩达" },
          { title: "李宏毅机器学习2024 (含GenAI)", platform: "B站", url: "https://www.bilibili.com/video/BV1J9StY5EFN", author: "李宏毅" }
        ],
        resources: [
          { title: "Scikit-learn官方文档", url: "https://scikit-learn.org/stable/" },
          { title: "《统计学习方法》李航", url: "https://book.douban.com/subject/33437381/" },
          { title: "Kaggle Learn", url: "https://www.kaggle.com/learn" }
        ],
        status: "pending"
      },
      {
        id: 6,
        title: "经典ML算法实战",
        description: "线性回归、逻辑回归、决策树、随机森林、SVM、KNN、K-Means、XGBoost",
        videos: [
          { title: "机器学习算法深度解析", platform: "B站", url: "https://www.bilibili.com/video/BV1MckEY5EYM", author: "吴恩达" }
        ],
        resources: [
          { title: "Scikit-learn实战教程", url: "https://scikit-learn.org/stable/tutorial/index.html" },
          { title: "Kaggle竞赛平台", url: "https://www.kaggle.com/competitions" }
        ],
        status: "pending"
      },
      {
        id: 7,
        title: "深度学习基础与PyTorch",
        description: "神经网络原理、反向传播、激活函数、损失函数、优化器、CNN基础、RNN/LSTM",
        videos: [
          { title: "动手学深度学习 v2 (PyTorch版)", platform: "B站", url: "https://www.bilibili.com/video/BV1L64y1m7Nh", author: "李沐" },
          { title: "PyTorch 深度学习快速入门", platform: "B站", url: "https://www.bilibili.com/video/BV1hE411t7RN", author: "小土堆" }
        ],
        resources: [
          { title: "小土堆 PyTorch GitHub 源码", url: "https://github.com/xiaotudui/pytorch-tutorial" },
          { title: "动手学深度学习官方教材", url: "https://zh.d2l.ai/" },
          { title: "PyTorch 官方文档", url: "https://pytorch.org/docs/" }
        ],
        status: "pending"
      }
    ]
  },
  practical: {
    title: "第三阶段：大模型核心技术",
    duration: "第11-18周",
    description: "深入理解大语言模型的核心技术，掌握Transformer架构和LLM原理，这是大模型岗位的核心技能",
    color: "#ef4444",
    items: [
      {
        id: 8,
        title: "Transformer架构精读",
        description: "Self-Attention机制、位置编码、多头注意力、编码器/解码器架构、Layer Norm、残差连接",
        videos: [
          { title: "Transformer 论文精读", platform: "B站", url: "https://www.bilibili.com/video/BV1pu411o7BE", author: "跟李沐学AI" }
        ],
        resources: [
          { title: "Attention Is All You Need", url: "https://arxiv.org/abs/1706.03762" },
          { title: "The Illustrated Transformer", url: "https://jalammar.github.io/illustrated-transformer/" },
          { title: "The Annotated Transformer", url: "https://nlp.seas.harvard.edu/annotated-transformer/" }
        ],
        status: "pending"
      },
      {
        id: 9,
        title: "大语言模型原理",
        description: "GPT/BERT/LLaMA/Qwen架构、预训练目标（CLM/MLM）、Tokenization（BPE/SentencePiece）、Scaling Laws",
        videos: [

        ],
        resources: [
          { title: "李宏毅 2025 课程官方主页", url: "https://speech.ee.ntu.edu.tw/~hylee/GenAI-ML/2025-fall.php" },
          { title: "Hugging Face 模型库", url: "https://huggingface.co/models" },
          { title: "李宏毅生成式 AI 学习笔记", url: "https://hackmd.io/@HobbyLearn/LeeGenAI2025" }
        ],
        status: "pending"
      },
      {
        id: 10,
        title: "Prompt Engineering 提示工程",
        description: "提示词设计、思维链（CoT）、Few-shot/Zero-shot Learning、结构化输出、Tree-of-Thought、Self-Consistency",
        videos: [
          { title: "ChatGPT 提示工程 (吴恩达/OpenAI)", platform: "B站", url: "https://www.bilibili.com/video/BV1gs4y1R7EJ", author: "吴恩达" }
        ],
        resources: [
          { title: "OpenAI Prompt Guide", url: "https://platform.openai.com/docs/guides/prompt-engineering" },
          { title: "Learn Prompting (中文)", url: "https://learnprompting.org/zh-Hans" },
          { title: "Prompt Engineering Guide", url: "https://www.promptingguide.ai/zh" }
        ],
        status: "pending"
      }
    ]
  },
  advanced_practice: {
    title: "第四阶段：大模型应用工程",
    duration: "第19-26周",
    description: "掌握大模型应用开发全栈能力，从微调到部署，成为实战型大模型工程师",
    color: "#8b5cf6",
    items: [
      {
        id: 11,
        title: "LangChain / LlamaIndex 开发",
        description: "LCEL链式调用、Agent智能代理、Memory记忆、Tool/Function Calling、LlamaIndex索引",
        videos: [
          { title: "LangChain 2024 实战课", platform: "B站", url: "https://www.bilibili.com/video/BV1cruvzyEDb", author: "跟龙哥学AI" }
        ],
        resources: [
          { title: "LangChain官方文档", url: "https://python.langchain.com/docs/" },
          { title: "LlamaIndex文档", url: "https://docs.llamaindex.ai/" },
          { title: "LangChain GitHub", url: "https://github.com/langchain-ai/langchain" }
        ],
        status: "pending"
      },
      {
        id: 12,
        title: "RAG 检索增强生成",
        description: "向量数据库（Chroma/FAISS/Milvus）、文档切分策略、Embedding模型、混合检索、重排序（Reranker）、高级RAG",
        videos: [
          { title: "RAG 检索增强生成原理与实战", platform: "B站", url: "https://www.bilibili.com/video/BV1cruvzyEDb?p=2", author: "跟龙哥学AI" }
        ],
        resources: [
          { title: "Chroma向量数据库", url: "https://docs.trychroma.com/" },
          { title: "FAISS (Meta)", url: "https://github.com/facebookresearch/faiss" },
          { title: "RAG Survey论文", url: "https://arxiv.org/abs/2312.10997" }
        ],
        status: "pending"
      },
      {
        id: 13,
        title: "AI Agent 智能体开发",
        description: "Agent架构设计、ReAct/Plan-and-Execute模式、Tool Calling、多Agent协作、MCP协议",
        videos: [
          { title: "LangChain Agent 全流程系统课", platform: "B站", url: "https://www.bilibili.com/video/BV1cruvzyEDb", author: "跟龙哥学AI" }
        ],
        resources: [
          { title: "AutoGPT", url: "https://github.com/Significant-Gravitas/AutoGPT" },
          { title: "CrewAI", url: "https://github.com/crewAIInc/crewAI" },
          { title: "MCP协议规范", url: "https://modelcontextprotocol.io/" }
        ],
        status: "pending"
      },
      {
        id: 14,
        title: "大模型微调 (SFT/LoRA/RLHF)",
        description: "LoRA/QLoRA/DoRA原理、PEFT参数高效微调、LLaMA-Factory、数据集构建、DPO/ORPO对齐",
        videos: [
          { title: "LLaMA-Factory 微调实战", platform: "B站", url: "https://www.bilibili.com/video/BV1rYjJzJERw", author: "AI教程" },
          { title: "大模型微调完整教程 (含RLHF)", platform: "B站", url: "https://www.bilibili.com/video/BV13fTrzzEmZ", author: "AI大佬" }
        ],
        resources: [
          { title: "LLaMA-Factory", url: "https://github.com/hiyouga/LLaMA-Factory" },
          { title: "Hugging Face PEFT", url: "https://github.com/huggingface/peft" },
          { title: "LoRA论文", url: "https://arxiv.org/abs/2106.09685" }
        ],
        status: "pending"
      },
      {
        id: 15,
        title: "模型部署与推理优化",
        description: "vLLM/SGLang高性能推理、模型量化（GGUF/GPTQ/AWQ）、Ollama本地部署、OpenAI Compatible API、FastAPI服务",
        videos: [

        ],
        resources: [
          { title: "vLLM文档", url: "https://docs.vllm.ai/" },
          { title: "Ollama", url: "https://ollama.com/" },
          { title: "llama.cpp", url: "https://github.com/ggerganov/llama.cpp" }
        ],
        status: "pending"
      }
    ]
  },
  research: {
    title: "第五阶段：前沿方向（科研向）",
    duration: "第27-32周",
    description: "深入前沿研究方向，掌握多模态、安全对齐、高效推理等方向，为科研论文和学术发展打基础",
    color: "#ec4899",
    items: [
      {
        id: 16,
        title: "多模态大模型",
        description: "CLIP/SigLIP视觉编码、LLaVA/Qwen-VL多模态对话、文生图（SD/FLUX）、视频理解与生成",
        videos: [
          { title: "CLIP 论文精读", platform: "B站", url: "https://www.bilibili.com/video/BV1SL4y1s7LQ", author: "跟李沐学AI" }
        ],
        resources: [
          { title: "CLIP论文", url: "https://arxiv.org/abs/2103.00020" },
          { title: "LLaVA项目", url: "https://github.com/haotian-liu/LLaVA" },
          { title: "Stable Diffusion", url: "https://github.com/Stability-AI/stablediffusion" }
        ],
        status: "pending"
      },
      {
        id: 17,
        title: "大模型安全与对齐",
        description: "RLHF/DPO/KTO训练、Constitutional AI、Red Teaming、越狱攻击防御、AI安全评估",
        videos: [
          { title: "大模型对齐技术 (PPO/DPO)", platform: "B站", url: "https://www.bilibili.com/video/BV13fTrzzEmZ", author: "AI大佬" }
        ],
        resources: [
          { title: "InstructGPT论文", url: "https://arxiv.org/abs/2203.02155" },
          { title: "DPO论文", url: "https://arxiv.org/abs/2305.18290" },
          { title: "Constitutional AI", url: "https://arxiv.org/abs/2212.08073" }
        ],
        status: "pending"
      },
      {
        id: 18,
        title: "高效推理与长上下文",
        description: "KV Cache优化、Speculative Decoding、Flash Attention、PagedAttention、RoPE扩展、MoE架构",
        videos: [
          { title: "大模型推理加速技术详解", platform: "B站", url: "https://www.bilibili.com/video/BV1djgRzxEts", author: "LlamaFactory" }
        ],
        resources: [
          { title: "Flash Attention", url: "https://github.com/Dao-AILab/flash-attention" },
          { title: "PagedAttention论文", url: "https://arxiv.org/abs/2309.06180" },
          { title: "Mamba (SSM)", url: "https://arxiv.org/abs/2312.00752" }
        ],
        status: "pending"
      },
      {
        id: 19,
        title: "AI论文写作与科研方法",
        description: "论文选题方法论、实验设计与Ablation Study、LaTeX论文写作、顶会投稿（NeurIPS/ICML/ICLR/ACL）",
        videos: [
          { title: "沐神：如何读论文 (方法论)", platform: "B站", url: "https://www.bilibili.com/video/BV1H44y1t75x", author: "跟李沐学AI" }
        ],
        resources: [
          { title: "arXiv AI分类", url: "https://arxiv.org/list/cs.AI/recent" },
          { title: "Papers with Code", url: "https://paperswithcode.com/" },
          { title: "Semantic Scholar", url: "https://www.semanticscholar.org/" }
        ],
        status: "pending"
      }
    ]
  }
}

export const dailyTasks = [
  { id: 1, task: "观看1-2小时学习视频（做笔记）", completed: false },
  { id: 2, task: "完成代码实战练习（至少30min）", completed: false },
  { id: 3, task: "阅读1篇AI论文摘要/导读", completed: false },
  { id: 4, task: "整理学习笔记（Notion/Obsidian）", completed: false },
  { id: 5, task: "浏览AI新闻动态（10min）", completed: false },
  { id: 6, task: "参与技术社区讨论/提问", completed: false }
]

export const studyTips = [
  "建议每天学习2-3小时，保持学习的连贯性，周末可以集中突破难点",
  "理论学习后一定要动手写代码实践，纸上得来终觉浅",
  "每周至少精读1篇相关论文，用自己的话写读论文笔记",
  "建立系统化的知识体系，推荐使用 Notion 或 Obsidian 做知识管理",
  "参加 Kaggle 比赛或者为开源项目贡献代码，提升实战能力",
  "关注顶会论文（NeurIPS/ICML/ICLR/ACL/EMNLP），了解最新前沿",
  "加入学习社区（Datawhale/HuggingFace/Reddit ML），和同行交流",
  "把学到的东西写成博客或做分享，教是最好的学"
]
