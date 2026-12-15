window.SURVEY = {
 "tools": [
  {
   "n": 1,
   "name": "Bitbead",
   "url": "https://www.bitbead.app/en/generator",
   "kind": "web"
  },
  {
   "n": 2,
   "name": "Beadmachine",
   "url": "https://pkg.go.dev/github.com/cornelk/beadmachine",
   "kind": "web"
  },
  {
   "n": 3,
   "name": "Beads",
   "url": "https://github.com/hiro-sys/iron-beads-designer",
   "kind": "git"
  },
  {
   "n": 4,
   "name": "Pixelbead",
   "url": "https://www.pixelbead.art/?utm_source=devto&utm_medium=organic_article&utm_campaign=launch_jun_2026",
   "kind": "web"
  },
  {
   "n": 5,
   "name": "Perler Bead Pattern Maker",
   "url": "https://madegooddesigns.com/tools/perler-bead-pattern-maker/",
   "kind": "web"
  },
  {
   "n": 6,
   "name": "Perler Pattern",
   "url": "https://clawhub.ai/tobewin/skills/perler-pattern",
   "kind": "ai agent"
  },
  {
   "n": 7,
   "name": "KP",
   "url": "https://kandipad.com/fuse-bead-patterns?s=3d",
   "kind": "web: 给了可以组装成3d物体的图纸"
  },
  {
   "n": 8,
   "name": "Beadify",
   "url": "https://beadify.app/how-to-iron-fuse-beads",
   "kind": "有关熨烫的指南"
  }
 ],
 "papers": [
  {
   "id": 1,
   "short": "SD-πXL",
   "tier": "S",
   "title": "SD-πXL: Generating Low-Resolution Quantized Imagery via Score Distillation",
   "authors": "A. Binninger, O. Sorkine-Hornung；ETH Zurich",
   "links": [
    {
     "label": "Paper",
     "url": "https://arxiv.org/abs/2410.06236"
    },
    {
     "label": "Code",
     "url": "https://github.com/AlexandreBinninger/SD-piXL"
    },
    {
     "label": "Project",
     "url": "https://igl.ethz.ch/projects/sd-pixl/"
    }
   ],
   "year": 2024,
   "yearText": "2024",
   "venue": "SIGGRAPH Asia 2024 Conference Papers，DOI 10.1145/3680528.3687570",
   "input": "文本提示（text prompt），可选条件图像；输出分辨率 H×W；n 色调色板",
   "task": "生成颜色严格取自给定调色板的低分辨率图像。以 Gumbel-softmax 将离散颜色选择松弛为可微形式，以 SDXL 的 latent score distillation 及 ControlNet（Canny 边缘、深度图）保持语义，并加入基于 FFT 的平滑正则。实物示例包括十字绣、拼豆与积木。",
   "value": "提供了可微的离散调色板选择方法，以及在低分辨率下保持语义的生成先验，可作为拼豆图纸生成阶段的基线。",
   "diff": "仅优化排布时的图案，未建模熨烫引起的形变与熔合，不包含留空选项，也没有连通性或结构约束。",
   "stages": [],
   "venueShort": "SIGGRAPH Asia",
   "gist": "限色低分辨率图像生成，含拼豆实例",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 2,
   "short": "ALPS",
   "tier": "S",
   "title": "Gradient Descent in the ALPS: Abstracted Low-Poly Stylization and Fabrication",
   "authors": "R. Wiersma, A. Binninger 等；ETH Zurich",
   "links": [
    {
     "label": "Paper",
     "url": "https://alexandrebinninger.com/ALPS/paper/alps.pdf"
    },
    {
     "label": "Code",
     "url": "https://github.com/rubenwiersma/alps"
    },
    {
     "label": "Project",
     "url": "https://alexandrebinninger.com/ALPS/"
    }
   ],
   "year": 2026,
   "yearText": "2026",
   "venue": "SIGGRAPH 2026 Conference Papers，DOI 10.1145/3799902.3811050",
   "input": "目标图像与固定调色板",
   "task": "将图像抽象为二维 low-poly 三角网格，要求网格为流形、无自相交且颜色限定于调色板。以深度条件的 score distillation 联合优化顶点位置与面颜色，并通过由细到粗的 edge collapse 改变网格拓扑。实物应用包括刺绣、彩色玻璃、木皮马赛克、钩针挂毯、拼布与 stencil。",
   "value": "通过网格简化处理离散拓扑变化的思路可用于留空优化；其 stencil 应用沿网格边保留材料以保证连通，与镂空拼豆的连通性问题同属一类。",
   "diff": "基本单元为自由多边形而非固定网格上的圆形豆子；其连通性由几何构造保证，而拼豆的连通性取决于熨烫这一物理过程；不预测制作后的外观变化。",
   "stages": [],
   "venueShort": "SIGGRAPH",
   "gist": "限色抽象与手工制作；stencil 连通性",
   "cats": [
    "design"
   ]
  },
  {
   "id": 3,
   "short": "Diceplay",
   "tier": "S",
   "title": "Diceplay: A Modular Canvas for Physical Image Composition",
   "authors": "M. Kodnongbua, …, A. Schulz；University of Washington 等",
   "links": [
    {
     "label": "Project",
     "url": "https://www.computationaldesign.group/publications/diceplay"
    },
    {
     "label": "Paper",
     "url": "https://dl.acm.org/doi/10.1145/3799902.3811206"
    }
   ],
   "year": 2026,
   "yearText": "2026",
   "venue": "SIGGRAPH 2026 Conference Papers，DOI 10.1145/3799902.3811206",
   "input": "文本提示；5×5 骰子网格，每颗骰子六面印有几何图案，计入旋转共 15 种 tile",
   "task": "为每个格子选择骰子朝上的面与旋转方向，组成符合提示的图像。方法在 tile 边界上进行插值，以形状文法（shape grammar）约束相邻格子之间的依赖，并以 Stochastic Rewrite Descent 交替执行 score distillation 梯度更新与离散改写。",
   "value": "实验表明 Gumbel-softmax 松弛在极低分辨率下失效，提示拼豆尺度的生成需单独验证；邻域约束下的离散改写可用于在保持连通的前提下决定留空；其用户研究显示 CLIP 分数与人类偏好相关性很低（R² = 0.013）。",
   "diff": "骰子之间不存在物理连接，制作过程不改变外观，不涉及结构问题。",
   "stages": [],
   "venueShort": "SIGGRAPH",
   "gist": "极低分辨率离散网格的图像生成",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 4,
   "short": "Legolization",
   "tier": "S",
   "title": "Legolization: Optimizing LEGO Designs",
   "authors": "S.-J. Luo, Y. Yue, C.-K. Huang, Y.-H. Chung, S. Imai, T. Nishita, B.-Y. Chen",
   "links": [
    {
     "label": "Paper",
     "url": "https://dl.acm.org/doi/10.1145/2816795.2818091"
    }
   ],
   "year": 2015,
   "yearText": "2015",
   "venue": "ACM Transactions on Graphics 34(6), Article 222（SIGGRAPH Asia 2015）",
   "input": "带颜色的三维模型",
   "task": "生成兼顾形状、颜色、砖块数量与物理稳定性的 LEGO 布局。第一阶段基于连通分量保证结构连通；第二阶段进行基于摩擦力与法向力的稳定性分析，并在最薄弱处局部重排砖块。",
   "value": "“先连通、再受力分析、于薄弱处局部修改”的流程可对应本项目的结构项 S；其指出图结构相同的布局可能具有不同的稳定性，说明仅凭图论规则不足以判断结构强度。对应 Stage 2 的 Q6 与 Q7：① 力分析模型——每块砖满足力与力矩平衡，摩擦力受最大摩擦载荷 T 约束，法向力只能受压，在所有满足平衡的力分布中求使最小剩余容量最大者，得到每个连接的受力、稳定性指标 C_M 与最弱连接；将容量写入目标而非约束，使不稳定的设计之间也可比较。拼豆可改写为每个熔合连接传递轴力、剪力与弯矩的线性规划。② 悬挂场景的最大承载力可通过逐步增大挂钩载荷直至 C_M 降为零得到（Q7）。③ 附录 A 以悬挂砝码测量最大摩擦载荷 T，可作为熨烫连接强度标定实验的模板。④ 悬臂桥实验表明图结构相同的布局稳定性可以不同，说明 Q3–Q5 的图论分析需由力学分析补充。",
   "diff": "研究对象为三维堆叠结构，连接方式为确定的卡扣，载荷为重力；拼豆为二维平面，连接依赖热熔且强度受工艺影响。",
   "stages": [
    "2"
   ],
   "venueShort": "SIGGRAPH Asia (TOG)",
   "gist": "连通性与受力稳定性的结构优化",
   "cats": [
    "design"
   ]
  },
  {
   "id": 5,
   "short": "Computational Thermoforming",
   "tier": "S",
   "title": "Computational Thermoforming",
   "authors": "C. Schüller, D. Panozzo, A. Grundhöfer, H. Zimmer, E. Sorkine, O. Sorkine-Hornung；ETH Zurich, Disney Research",
   "links": [
    {
     "label": "Paper",
     "url": "https://la.disneyresearch.com/wp-content/uploads/Computational-Thermoforming-Paper.pdf"
    },
    {
     "label": "Project",
     "url": "https://studios.disneyresearch.com/2016/07/11/computational-thermoforming/"
    }
   ],
   "year": 2016,
   "yearText": "2016",
   "venue": "ACM Transactions on Graphics（SIGGRAPH 2016），DOI 10.1145/2897824.2925914",
   "input": "带纹理的三维模型及对应模具",
   "task": "仿真塑料片在加热与真空成型过程中的形变（Batty 2012 粘性薄片模型，加入塑性、粘附接触，分松弛、模具上升、抽真空三阶段），并逆向计算平面塑料片上应打印的预畸变图案，使成型后的颜色与几何对齐。标定只需一个金字塔标定物：印上多尺度 RGB 噪声纹理与色卡，成型后拍照三维重建，经 homography 对齐与光流求出稠密位移场；9 个仿真参数中只拟合 4 个（杨氏模量、蠕变、屈服应变、粘度），在材料表给出的范围内以 625 点网格搜索；在半球与猫模型上验证，误差 1.5 与 1.6 mm，接近标定误差 1.3 mm；作者指出误差分布不均可能来自加热不均匀。",
   "value": "提供了“热过程仿真、外观预测、逆向设计”的完整框架，以及仅拟合少量材料参数、使用专用标定件、网格搜索参数并在未见形状上验证误差的标定流程，可用于熔合模型 F 的标定。对应 Stage 3：S3-Q1（每种熨烫条件熨一块标准测试板，旁置色卡拍照、homography 对齐网格，测外径、孔洞、颈部与颜色，再拟合膨胀率、孔洞闭合率、颈部生长速率、晕染宽度等少量参数，并跨熨烫条件插值）；S3-Q3（简化模型实现快速预览）；S3-Q5（预先补偿，如预先加宽易断的细颈）；S3-Q6（留出验证与误差分布分析）。其加热不均匀的发现提示家用熨斗需用可控加热设备标定，或采用位置相关或概率化的连接模型。对应 S3-Q8：作为熔合模型的初始标定（标准测试板、少量有效参数、网格搜索、留出验证），之后由 KOH 式贝叶斯校准（33、38）持续更新。",
   "diff": "处理的是连续塑料片的大变形，目标是复制已有物体；拼豆为离散单元的局部熔合，目标是生成图像作品。",
   "stages": [
    "3"
   ],
   "venueShort": "SIGGRAPH (TOG)",
   "gist": "热过程仿真、标定与逆向设计",
   "cats": [
    "process"
   ]
  },
  {
   "id": 6,
   "short": "Fabricable 3D Wire Art",
   "tier": "S",
   "title": "Fabricable 3D Wire Art",
   "authors": "K. Tojo, A. Shamir, B. Bickel, N. Umetani",
   "links": [
    {
     "label": "Paper",
     "url": "https://www.dropbox.com/scl/fi/pvvjthg9uir0sg16rvq2n/wireart_sig24.pdf?rlkey=ynzvq9t7ro9btbw8ejwfzjgzy&dl=0"
    },
    {
     "label": "Code",
     "url": "https://github.com/kenji-tojo/fab3dwire"
    },
    {
     "label": "Project",
     "url": "https://kenji-tojo.github.io/publications/fab3dwire/"
    }
   ],
   "year": 2024,
   "yearText": "2024",
   "venue": "SIGGRAPH 2024 Conference Papers，DOI 10.1145/3641519.3657453",
   "input": "三维模型、图像或文本",
   "task": "优化一条可由铁丝弯折而成的三维 B-spline 曲线，使其多视角可微渲染结果在语义上接近目标；以曲率、扭转与间隙构成可制造性正则项；同时生成辅助弯折的可打印夹具。",
   "value": "目标函数由语义损失与可制造性正则组成，与本项目目标函数的结构一致；同时输出辅助制造工具，可类比为输出熨烫建议。",
   "diff": "铁丝为连续媒介，约束为几何约束；拼豆为离散媒介，约束来自热熔合的物理过程。",
   "stages": [],
   "venueShort": "SIGGRAPH",
   "gist": "语义损失与可制造性正则的联合优化",
   "cats": [
    "design"
   ]
  },
  {
   "id": 7,
   "short": "Pixel Art Adaptation",
   "tier": "A",
   "title": "Pixel Art Adaptation for Handicraft Fabrication",
   "authors": "Y. Igarashi, T. Igarashi",
   "links": [
    {
     "label": "Paper",
     "url": "https://www.is.ocha.ac.jp/~yuki/papers/pixelArtAdaptation_PG2022.pdf"
    },
    {
     "label": "Project",
     "url": "https://www.is.ocha.ac.jp/~yuki/pixelArtAdaptation/index-e.html"
    }
   ],
   "year": 2022,
   "yearText": "2022",
   "venue": "Computer Graphics Forum 41(7)（Pacific Graphics 2022），pp. 489–494",
   "input": "pixel art 设计稿，以及制作过程中已完成（可能含错误）的部分",
   "task": "在编织、十字绣与串珠（bead weaving）等手工制作中出现错位、重复或遗漏时，调整尚未制作的部分以减弱错误的可见性。行间采用贪心策略，行内采用动态规划，并向用户提供多个候选方案。",
   "value": "是少数直接处理珠子类手工 pixel art 的学术工作；其基于相邻像素对保持的代价函数简单且可解释，可用于处理摆放阶段的误差。",
   "diff": "处理的是人为制作误差而非材料的物理变化；串珠可在制作中修改，而拼豆熨烫后无法修改。",
   "stages": [],
   "venueShort": "Pacific Graphics (CGF)",
   "gist": "珠子类手工 pixel art 的制作误差修正",
   "cats": [
    "process"
   ]
  },
  {
   "id": 8,
   "short": "BrickGPT",
   "tier": "A",
   "title": "Generating Physically Stable and Buildable Brick Structures from Text",
   "authors": "A. Pun, K. Deng, R. Liu, D. Ramanan, C. Liu, J.-Y. Zhu；Carnegie Mellon University",
   "links": [
    {
     "label": "Paper",
     "url": "https://arxiv.org/abs/2505.05469"
    },
    {
     "label": "Code",
     "url": "https://github.com/AvaLovelace1/BrickGPT"
    },
    {
     "label": "Project",
     "url": "https://avalovelace1.github.io/BrickGPT/"
    }
   ],
   "year": 2025,
   "yearText": "2025",
   "venue": "ICCV 2025（Best Paper）",
   "input": "文本提示",
   "task": "以微调的大语言模型在 20×20×20 网格上逐块自回归生成 LEGO 结构。生成过程中对每块砖进行有效性检查与拒绝采样，生成后进行受力稳定性分析，若不稳定则回退到首个不稳定砖块之前重新生成。",
   "value": "消融实验显示，去除拒绝采样与回退后稳定率由 98.8% 降至 12.8%，说明不考虑物理约束的生成结果难以制作；“违反约束即回退”的策略可用于留空决策。",
   "diff": "研究对象为三维结构，由文本生成，以卡扣连接；拼豆为二维，以图像为目标，依靠热熔连接。",
   "stages": [],
   "venueShort": "ICCV",
   "gist": "物理稳定性约束下的生成",
   "cats": [
    "design"
   ]
  },
  {
   "id": 9,
   "short": "BrickWright",
   "tier": "A",
   "title": "BrickWright: Agentic Creation of Physically Feasible Brick Builds",
   "authors": "A. Pun, …, M. Agrawala, J.-Y. Zhu；Carnegie Mellon University, Stanford University",
   "links": [
    {
     "label": "Paper",
     "url": "https://arxiv.org/abs/2610.31651"
    },
    {
     "label": "Code",
     "url": "https://github.com/AvaLovelace1/brickwright"
    },
    {
     "label": "Project",
     "url": "https://avalovelace1.github.io/brickwright/"
    }
   ],
   "year": 2026,
   "yearText": "2026",
   "venue": "arXiv 预印本 2610.31651",
   "input": "文本提示",
   "task": "为通用编程智能体提供一个 LEGO 搭建函数库，由智能体编写代码完成搭建，并在“规划、执行、验证”的循环中检查碰撞、悬空零件与连通分量数。",
   "value": "将“连通分量数为 1”作为独立的可行性指标进行报告，可用于评估熨烫后成品的连通性。",
   "diff": "仅进行几何检查，不含受力分析；拼豆的连通性需在物理层面判断，即熨烫后是否实际粘连及其强度。",
   "stages": [],
   "venueShort": "arXiv",
   "gist": "以连通分量数作为可行性指标",
   "cats": [
    "design"
   ]
  },
  {
   "id": 10,
   "short": "DreamWire",
   "tier": "A",
   "title": "Wired Perspectives: Multi-View Wire Art Embraces Generative AI",
   "authors": "Z. Qu, L. Yang, H. Zhang, T. Xiang, K. Pang, Y.-Z. Song",
   "links": [
    {
     "label": "Paper",
     "url": "https://arxiv.org/abs/2311.15421"
    },
    {
     "label": "Code",
     "url": "https://github.com/WinKawaks/DreamWire"
    },
    {
     "label": "Project",
     "url": "https://dreamwireart.github.io"
    }
   ],
   "year": 2024,
   "yearText": "2024",
   "venue": "CVPR 2024，pp. 6149–6158",
   "input": "最多三个视角各自对应的文本提示或草图",
   "task": "以 score distillation（草图输入时结合 ControlNet）优化三维 Bézier 曲线，经可微渲染生成从不同方向观看呈现不同物体的线材雕塑，并以最小生成树软约束使所有曲线连为一体。",
   "value": "提供了将连通性表述为可微损失的实例，可与以硬约束处理连通性的方法对比。",
   "diff": "优化对象为连续曲线参数，可直接求梯度；拼豆为离散网格选择，并需额外建模热熔合。",
   "stages": [],
   "venueShort": "CVPR",
   "gist": "连通性的可微软约束",
   "cats": [
    "design"
   ]
  },
  {
   "id": 11,
   "short": "MechStyle",
   "tier": "A",
   "title": "MechStyle: Augmenting Generative AI with Mechanical Simulation to Create Stylized and Structurally Viable 3D Models",
   "authors": "F. Faruqi, …, S. Mueller；MIT CSAIL 等",
   "links": [
    {
     "label": "Paper",
     "url": "https://arxiv.org/abs/2509.20571"
    },
    {
     "label": "Project",
     "url": "https://hcie.csail.mit.edu/research/mechstyle/mechstyle.html"
    }
   ],
   "year": 2025,
   "yearText": "2025",
   "venue": "ACM Symposium on Computational Fabrication（SCF 2025），DOI 10.1145/3745778.3766655",
   "input": "可三维打印的模型与风格描述",
   "task": "以 CLIP 引导的网格变形对模型进行风格化，同时通过有限元分析（FEA）模拟跌落测试，限制高应力区域的修改，以保证打印后的结构可用。",
   "value": "其前期研究表明无约束风格化结果中仅 25.55% 结构可用，这种先量化问题严重程度的实验设计可用于说明本项目的研究动机。",
   "diff": "研究对象为三维打印的连续实体，采用 FEA；拼豆为二维离散单元，熔合强度需通过实验标定。",
   "stages": [],
   "venueShort": "ACM SCF",
   "gist": "生成式设计与结构仿真结合",
   "cats": [
    "design"
   ]
  },
  {
   "id": 12,
   "short": "String Art",
   "tier": "A",
   "title": "String Art: Towards Computational Fabrication of String Images",
   "authors": "M. Birsak, F. Rist, P. Wonka, P. Musialski",
   "links": [
    {
     "label": "Paper",
     "url": "https://www.peterwonka.net/Publications/pdfs/2018.EG.Birsak.StringArt.pdf"
    },
    {
     "label": "Code",
     "url": "https://github.com/Exception1984/StringArt"
    },
    {
     "label": "Project",
     "url": "https://www.cg.tuwien.ac.at/research/publications/2018/Birsak2018-SA/"
    }
   ],
   "year": 2018,
   "yearText": "2018",
   "venue": "Computer Graphics Forum 37(2)（Eurographics 2018）",
   "input": "灰度图像与圆形框上的钉子位置",
   "task": "将钉子间连线的选择表述为非线性二值最小二乘问题并以迭代贪心算法求解，再将所选线段排列为可一次绕完的路径，由工业机器人完成制作。",
   "value": "将线宽等媒介属性写入前向模型；指出将二值问题松弛后取阈值的效果不如直接求解二值问题，对拼豆的留空决策有参考意义。",
   "diff": "线的叠加近似线性，且制作完成后不再变化；拼豆熨烫为非线性过程，会改变孔径、轮廓与连接关系。",
   "stages": [],
   "venueShort": "Eurographics (CGF)",
   "gist": "媒介前向模型与二值离散优化",
   "cats": [
    "design"
   ]
  },
  {
   "id": 13,
   "short": "Spider-Web String Art",
   "tier": "A",
   "title": "A Computational Approach for Spider Web-Inspired Fabrication of String Art",
   "authors": "S. Je, Y. Abileva, A. Bianchi, J.-C. Bazin；KAIST",
   "links": [
    {
     "label": "Paper",
     "url": "https://make.kaist.ac.kr/files/2019/Je_SpiderWeb_CAV19.pdf"
    },
    {
     "label": "Publisher",
     "url": "https://onlinelibrary.wiley.com/doi/abs/10.1002/cav.1904"
    }
   ],
   "year": 2019,
   "yearText": "2019",
   "venue": "Computer Animation and Virtual Worlds 30, e1904，DOI 10.1002/cav.1904",
   "input": "目标图像与支撑边界上的钉子位置",
   "task": "仅用一根连续的线绕出目标图像。以贪心策略逐步选择下一个钉子，代价为高斯模糊后的均方误差，并只允许机器可实现的连接；同时设计了低成本的自动绕线机。",
   "value": "将制造约束作为硬约束直接纳入优化；采用客观指标与小规模用户研究相结合的评估方式。",
   "diff": "其约束为路径连续性；拼豆的约束为网格上的区域连通性与熔合强度。",
   "stages": [],
   "venueShort": "CAVW",
   "gist": "制造约束作为优化硬约束",
   "cats": [
    "design"
   ]
  },
  {
   "id": 14,
   "short": "Fully Automated Bead Art Assembly",
   "tier": "B",
   "title": "Fully Automated Bead Art Assembly for Smart Manufacturing Using Dynamic Compensation Approach",
   "authors": "K. Murakami, S. Huang, M. Ishikawa, Y. Yamakawa；The University of Tokyo",
   "links": [
    {
     "label": "Paper",
     "url": "https://www.fujipress.jp/jrm/rb/robot003400050936"
    },
    {
     "label": "J-STAGE",
     "url": "https://www.jstage.jst.go.jp/article/jrobomech/34/5/34_936/_article/-char/ja"
    }
   ],
   "year": 2022,
   "yearText": "2022",
   "venue": "Journal of Robotics and Mechatronics 34(5), 936–945，DOI 10.20965/jrm.2022.p0936",
   "input": "拼豆图纸与高速视觉的实时图像",
   "task": "工业机器人从传送带上逐颗拾取直径 5 mm 的拼豆并插入拼豆板，通过动态补偿实时修正定位误差。按颜色拾取的成功率约 81%，插入成功率约 95%。",
   "value": "是以拼豆为对象的学术制造工作，其摆放误差数据可用于分析制作阶段的误差。",
   "diff": "只解决自动摆放问题，不涉及图案设计与熨烫。",
   "stages": [],
   "venueShort": "J. Robotics & Mechatronics",
   "gist": "拼豆的机器人自动摆放",
   "cats": [
    "process"
   ]
  },
  {
   "id": 15,
   "short": "Pixelated Image Abstraction",
   "tier": "B",
   "title": "Pixelated Image Abstraction",
   "authors": "扩展版：Pixelated Image Abstraction with Integrated User Constraints；T. Gerstner, D. DeCarlo, M. Alexa, A. Finkelstein, Y. Gingold, A. Nealen",
   "links": [
    {
     "label": "Paper",
     "url": "https://cragl.cs.gmu.edu/pixelate/pixelated_image_abstraction-journal.pdf"
    },
    {
     "label": "Project",
     "url": "https://cragl.cs.gmu.edu/pixelate/journal.html"
    }
   ],
   "year": 2013,
   "yearText": "2012（会议版）；2013（期刊扩展版）",
   "venue": "NPAR 2012；Computers & Graphics 37(5), 333–347（2013）",
   "input": "图像、目标分辨率与颜色数",
   "task": "以改进的 SLIC 超像素与 mass-constrained deterministic annealing 交替优化像素划分与调色板，生成限色 pixel art；扩展版支持用户约束。",
   "value": "经典的基于优化的 pixel art 生成方法，代码公开，可作为对比基线。扩展版允许用户以约束指定重要区域，可与 CLIPasso（20）的自动重要性图互补，用于 Stage 2 的 Q1；其在固定低分辨率网格上的抽象可作为 Q2 的离散基线。",
   "diff": "不包含语义先验，不考虑实物制作；调色板由算法自动求得，而非实际拼豆色卡。",
   "stages": [
    "2"
   ],
   "venueShort": "NPAR / Computers & Graphics",
   "gist": "基于优化的 pixel art 生成",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 16,
   "short": "Content-Adaptive Image Downscaling",
   "tier": "B",
   "title": "Content-Adaptive Image Downscaling",
   "authors": "J. Kopf, A. Shamir, P. Peers",
   "links": [
    {
     "label": "Paper (ACM)",
     "url": "https://doi.org/10.1145/2508363.2508370"
    }
   ],
   "year": 2013,
   "yearText": "2013",
   "venue": "ACM Transactions on Graphics 32(6), Article 173（SIGGRAPH Asia 2013）",
   "input": "高分辨率图像（自然图像、卡通或矢量图）与目标输出尺寸",
   "task": "为每个输出像素构造由空间与颜色 Gaussian 组成的 bilateral kernel，以带约束的 EM 算法优化 kernel 的形状与位置，使其贴合局部图像特征；每轮迭代后施加空间、局部性与边缘方向约束。可结合 mean shift 或 k-means 后处理实现限色 pixel art。",
   "value": "可用于 Stage 1 中输入图像大于拼豆板时的缩小步骤，尤其适合卡通与线稿输入；其\"缩小后线条保持连通\"的特性与本项目的连通性目标可作类比。",
   "diff": "限色仅为后处理，不受实际拼豆色卡约束；不支持留空；不处理板子大于输入图像（放大）的情形；不考虑熨烫；迭代优化速度较慢。",
   "stages": [
    "1"
   ],
   "venueShort": "SIGGRAPH Asia (TOG)",
   "gist": "内容自适应缩小，保持线条连通",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 17,
   "short": "Perceptually Based Downscaling",
   "tier": "B",
   "title": "Perceptually Based Downscaling of Images",
   "authors": "A. C. Öztireli, M. Gross",
   "links": [
    {
     "label": "Paper (ACM)",
     "url": "https://doi.org/10.1145/2766891"
    }
   ],
   "year": 2015,
   "yearText": "2015",
   "venue": "ACM Transactions on Graphics 34(4), Article 77（SIGGRAPH 2015）",
   "input": "高分辨率图像与缩小倍数",
   "task": "以感知图像质量指标 SSIM 衡量输入与输出的差异，将缩小表述为优化问题，并推导出闭式解；该解等价于一种自适应 unsharp masking 滤波，保持局部亮度与对比度并最大化结构相似性，运行速度接近线性滤波。",
   "value": "可作为 Stage 1 中照片类输入的快速缩小方法；以感知指标而非像素误差衡量结果的思路，可借鉴到本项目对熨烫后结果与输入图像的比较。",
   "diff": "输出为连续颜色，不进行限色；对规则高频图案仍会产生混叠；不支持留空与放大；不考虑熨烫。",
   "stages": [
    "1"
   ],
   "venueShort": "SIGGRAPH (TOG)",
   "gist": "基于 SSIM 的感知缩小，闭式解",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 18,
   "short": "Depixelizing Pixel Art",
   "tier": "B",
   "title": "Depixelizing Pixel Art",
   "authors": "J. Kopf, D. Lischinski",
   "links": [
    {
     "label": "Paper (ACM)",
     "url": "https://doi.org/10.1145/2010324.1964994"
    }
   ],
   "year": 2011,
   "yearText": "2011",
   "venue": "ACM Transactions on Graphics 30(4)（SIGGRAPH 2011）",
   "input": "手绘的小尺寸 pixel art 图像",
   "task": "构建像素相似图，用三条感知启发式（曲线、稀疏像素、孤岛）消解对角连接的歧义，以广义 Voronoi 图重塑像素格子，再拟合并优化 B-spline 轮廓，输出可任意倍数放大的矢量图。",
   "value": "当输入为小尺寸 pixel art、而所选拼豆板大于输入时，可用于放大；其对角连通歧义的处理方式（含避免孤岛的规则）可借鉴到判断哪些对角相邻的豆子需要加固。",
   "diff": "不补充新细节，仅平滑轮廓；对抗锯齿或由照片缩小得到的输入效果差；输出为连续矢量图，不限色、不支持留空，不考虑熨烫。",
   "stages": [],
   "venueShort": "SIGGRAPH (TOG)",
   "gist": "pixel art 矢量化放大；对角连通歧义处理",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 19,
   "short": "Real-ESRGAN",
   "tier": "B",
   "title": "Real-ESRGAN: Training Real-World Blind Super-Resolution with Pure Synthetic Data",
   "authors": "X. Wang, L. Xie, C. Dong, Y. Shan",
   "links": [
    {
     "label": "Paper (arXiv)",
     "url": "https://arxiv.org/abs/2107.10833"
    },
    {
     "label": "Code",
     "url": "https://github.com/xinntao/Real-ESRGAN"
    }
   ],
   "year": 2021,
   "yearText": "2021",
   "venue": "ICCV Workshops 2021；arXiv 2107.10833",
   "input": "存在未知退化（模糊、噪声、JPEG 压缩等）的低分辨率真实图像",
   "task": "以二阶退化过程与 sinc 滤波器合成训练数据，训练基于 ESRGAN 生成器与带 spectral normalization 的 U-Net 判别器的超分辨率网络，实现 ×4 放大，同时去除伪影并恢复纹理。",
   "value": "当输入为低质量照片、而所选拼豆板大于输入时，可作为 Stage 1 的预处理，放大输入并去除噪声与压缩伪影，使后续色卡量化更干净。",
   "diff": "补出的纹理由 GAN 先验生成，不保证忠实于原图，且大部分会在缩小到板子分辨率并量化到色卡时丢失；训练数据为自然照片，不适合手绘 pixel art；不限色、不考虑熨烫。",
   "stages": [
    "1"
   ],
   "venueShort": "ICCV Workshops",
   "gist": "真实图像盲超分辨率，放大并去伪影",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 20,
   "short": "CLIPasso",
   "tier": "A",
   "title": "CLIPasso: Semantically-Aware Object Sketching",
   "authors": "Y. Vinker, E. Pajouheshgar, J. Y. Bo, R. C. Bachmann, A. H. Bermano, D. Cohen-Or, A. Zamir, A. Shamir",
   "links": [
    {
     "label": "Paper (arXiv)",
     "url": "https://arxiv.org/abs/2202.05822"
    },
    {
     "label": "Project",
     "url": "https://clipasso.github.io/clipasso/"
    }
   ],
   "year": 2022,
   "yearText": "2022",
   "venue": "ACM Transactions on Graphics 41(4)（SIGGRAPH 2022）；arXiv 2202.05822",
   "input": "单个物体的图像（有背景时先用 U2-Net 去背景）与笔画数 n",
   "task": "将草图表示为 n 条黑色 Bézier 曲线，经可微光栅化器（diffvg）渲染后，以 CLIP 感知损失（ResNet101 第 3、4 层特征的 L2 几何项，加 0.1 倍最终 embedding 的余弦语义项）直接优化控制点；笔画初始位置按 CLIP ViT 注意力 relevancy map 与 XDoG 边缘图的乘积采样；通过减少 n 控制抽象程度，并以用户实验（类别级与实例级识别）和 CLIP zero-shot 分类器评估可识别性。",
   "value": "与 Stage 2 的 Q1（哪些拼豆对识别最重要）和 Q2（如何在不影响识别的前提下减少拼豆）直接对应。① 注意力 relevancy map × 边缘图可下采样为每个 peg 的重要性图；② 实验表明 L2 与 LPIPS 不适合稀疏表示，CLIP 几何加语义损失可作为保真项；③ 笔画数对应拼豆预算，用户实验给出可识别性的断点（4 笔类别识别率 36%，8 笔 87%），可沿用此评估方式；④ 论文指出只删除、不重新放置的抽象方式（Muhammad et al. 2018）在高抽象程度下是次优的，提示拼豆的精简算法应允许交换或重新放置。",
   "diff": "笔画是连续、可微的曲线，拼豆是离散的 0/1 网格；不要求连通，也不考虑结构稳定性；以笔画数而非材料数量计预算；在 224×224 分辨率下渲染，远高于拼豆板；不考虑熨烫。",
   "stages": [
    "2"
   ],
   "venueShort": "SIGGRAPH (TOG)",
   "gist": "用最少笔画保持可识别性；CLIP 感知损失与显著性初始化",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 21,
   "short": "Quantifying Visual Abstraction Quality for Stipple Drawings",
   "tier": "A",
   "title": "Quantifying Visual Abstraction Quality for Stipple Drawings",
   "authors": "M. Spicker, F. Hahn, T. Lindemeier, D. Saupe, O. Deussen",
   "links": [
    {
     "label": "Paper (ACM)",
     "url": "https://doi.org/10.1145/3092919.3092923"
    }
   ],
   "year": 2017,
   "yearText": "2017",
   "venue": "NPAR 2017（Proceedings of the Symposium on Non-Photorealistic Animation and Rendering）",
   "input": "灰度图像，以及用 Weighted Voronoi Stippling（Secord 2002）在不同点数下生成的点画",
   "task": "提出与图像尺寸和内容无关的归一化指标 tonal percentage τ（点数占输入图像色调总和的比例）；通过众包成对比较实验（5 级 Likert 量表，245 名有效参与者，63000 条有效回答），用扩展的 Thurstone 模型重建绝对的感知抽象质量分数（MAS）；拟合得到对数模型 MAS(τ) = α \\+ β·ln(τ − γ)，R² 约 0.96，符合 Weber–Fechner 定律，并在新图像上验证（解释 94% 的方差）。",
   "value": "与 Stage 2 的 Q2（如何在不影响识别的前提下减少拼豆）直接对应。① 点画与拼豆同属离散点表示，其结论\"质量随点数对数增长\"为拼豆预算选择提供依据：τ 从 10% 增加到 20% 的质量提升是 40% 到 50% 的三倍以上，作者建议取色调总和的 20–40%；② tonal percentage 可借鉴为跨图像比较的归一化豆子预算；③ 成对比较加 Thurstone 重建的实验设计可直接用于拼豆的用户研究，并可用来校验 CLIP loss 等自动指标。",
   "diff": "对数模型单调递增，不存在最优点数，需按应用权衡；全图重要性均匀，不考虑语义（作者将人脸等重点区域列为未来工作），因此不直接回答 Q1；点的位置连续且互不相连，无连通与稳定性要求；只针对灰度，不考虑实物制作与熨烫。",
   "stages": [
    "2"
   ],
   "venueShort": "NPAR",
   "gist": "点数与感知抽象质量呈对数关系；成对比较用户实验",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 22,
   "short": "Depth-First Search and Linear Graph Algorithms",
   "tier": "S",
   "title": "Depth-First Search and Linear Graph Algorithms",
   "authors": "R. Tarjan",
   "links": [
    {
     "label": "Paper",
     "url": "https://epubs.siam.org/doi/epdf/10.1137/0201010"
    },
    {
     "label": "NetworkX 实现：articulation_points",
     "url": "https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.components.articulation_points.html"
    }
   ],
   "year": 1972,
   "yearText": "1972",
   "venue": "SIAM Journal on Computing 1(2), 146–160",
   "input": "无向图（求割点与双连通分量）或有向图（求强连通分量）",
   "task": "证明对无向图做深度优先搜索（DFS）得到的有向图是 palm tree，即每条非树边都从某个顶点指向其祖先；据此定义 LOWPT(v)（沿树边向下、再经至多一条回边可到达的最小编号顶点），并给出割点判据：非根顶点 a 是割点，当且仅当它有子节点 v 满足 LOWPT(v) ≥ a；根是割点，当且仅当它有两个及以上子节点。一次 DFS 配合边栈即可求出全部割点与双连通分量，时间与空间均为 O(V+E)，在常数因子内最优。NetworkX 以非递归 DFS 实现该算法（文档引用 Hopcroft & Tarjan, CACM 16:372–378, 1973）。",
   "value": "直接对应 Stage 2 的 Q3 与 Q4。① Q3：在豆子邻接图（边由熨烫后是否粘合决定，4 邻接或 8 邻接）上，只删除非割点的豆子即可保证作品始终连通；每次删除后重新计算的代价在 100×100 板子上仅为毫秒级。② Q4：割点对应\"某颗豆失效即导致分离\"的位置，结合同类 DFS 算法求出的桥（bridge），可覆盖\"某个连接断裂即导致分离\"的情况，并按断开后脱落的豆子数排序，得到脆弱性地图。",
   "diff": "只诊断弱点，不负责修复，补强需要双连通增广（biconnectivity augmentation）或 Steiner 树；连接只分有无，不表达粘合强度；只考虑拓扑，不考虑受力（长悬臂根部即使不是割点也可能断裂）；NetworkX 约定两点一边的\"二元组\"也算一个双连通分量，因此只看割点会漏掉单一连接，必须同时求桥。",
   "stages": [
    "2"
   ],
   "venueShort": "SIAM J. Computing",
   "gist": "线性时间求割点与双连通分量；连通性检查与单点失效分析的基础",
   "cats": [
    "algo"
   ]
  },
  {
   "id": 23,
   "short": "Maximal Flow Through a Network",
   "tier": "S",
   "title": "Maximal Flow Through a Network",
   "authors": "L. R. Ford, Jr., D. R. Fulkerson",
   "links": [
    {
     "label": "Paper",
     "url": "https://www.cs.yale.edu/homes/lans/readings/routing/ford-max_flow-1956.pdf"
    },
    {
     "label": "NetworkX 实现：minimum_cut",
     "url": "https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.flow.minimum_cut.html"
    }
   ],
   "year": 1956,
   "yearText": "1956",
   "venue": "Canadian Journal of Mathematics 8, 399–404",
   "input": "网络（图），每条边带有正的容量（capacity），并指定源点 a 与汇点 b",
   "task": "① 证明最大流最小割定理：从 a 到 b 的最大流值等于所有割（删去后使 a、b 不连通的极小边集）中容量之和的最小值；证明为非构造性的，利用流构成凸多面体，并说明在所有最大流中都饱和的边包含一个最小割。② 对 a、b 位于外边界的平面网络，证明最上方的路径与每个割恰好相交一次，由此给出逐条路径推流的手算方法。③ 指出平面网络的对偶关系：原图中 a 到 b 的最小割对应对偶图中的最短路径。④ 指出多对互不相通的源汇点时定理不成立。",
   "value": "直接对应 Stage 2 的 Q5（悬挂时最危险的断裂线）。① 以粘合强度作为容量、挂钩处的豆子作为源点，最小割即断开所需总强度最小的一组连接；② 4 邻接的拼豆网格是平面图，断裂线等价于对偶图（豆子间空隙）中按强度加权的最短路径，可直接画在作品上；③ 以每颗豆的重量连向超级汇点，可将\"脱落重量与割强度之比最大\"的断裂线化为一系列最小割问题（参数化最小割）；④ Q4 中的桥是容量全为 1 时割值为 1 的特例，两者可统一。",
   "diff": "容量模型只表达拉断，不表达弯矩，长悬臂根部的危险需要 Q6 的力学分析；8 邻接时对角边相互交叉，网格不再是平面图，对偶最短路方法不再适用，需改用一般最大流算法；直接以挂钩为源点、其余豆子为汇点的最小割会紧贴挂钩，必须结合脱落重量；容量需由熨烫后的拉伸实验标定。",
   "stages": [
    "2"
   ],
   "venueShort": "Canadian J. Mathematics",
   "gist": "最大流最小割定理；平面图最小割等于对偶图最短路",
   "cats": [
    "algo"
   ]
  },
  {
   "id": 24,
   "short": "Designing Structurally-Sound Ornamental Curve Networks",
   "tier": "A",
   "title": "Designing Structurally-Sound Ornamental Curve Networks",
   "authors": "J. Zehnder, S. Coros, B. Thomaszewski",
   "links": [
    {
     "label": "Paper (ACM)",
     "url": "https://doi.org/10.1145/2897824.2925888"
    }
   ],
   "year": 2016,
   "yearText": "2016",
   "venue": "ACM Transactions on Graphics 35(4)（SIGGRAPH 2016）",
   "input": "三维曲面（Loop 细分曲面）与用户定义的二维样条曲线库",
   "task": "将曲线建模为嵌入曲面的弹性曲线（discrete elastic rods），通过最小化弯曲、拉伸、防穿透与接触能量，交互式地放置、变形和连接曲线，生成可 3D 打印的装饰曲线网络；在结构分析中，由于手持与运输载荷无法预测，计算弹性能量 Hessian 的最小特征值模态（最容易发生的变形），并在空间上相近但未相连的点之间设置虚拟边，以其在低能量模态下的应变率指示最值得增加连接的位置，交由用户修正；修正后在 1000 个位置施加载荷，峰值变形降低约 2.24 倍。",
   "value": "对应 Stage 2 的 Q6（载荷未知时的变形分析）与 Q8（补强位置）。① 拼豆可建模为格子弹簧网络，以刚度矩阵的低阶特征模态找出最软的变形方式；② 指出变形最大处不一定是最佳补强处（两个半球仅以一条曲线相连的例子），虚拟边可直接用于判断在哪两颗隔空相邻的豆子之间补一颗桥接豆最有效。",
   "diff": "分析的是刚度与变形，不计算应力，不判断是否断裂；补强由用户手动完成；面向连续曲线与曲面，而非离散网格；假设线弹性、小变形。",
   "stages": [
    "2"
   ],
   "venueShort": "SIGGRAPH (TOG)",
   "gist": "特征模态分析找最软变形；虚拟边指示最佳补强位置",
   "cats": [
    "design"
   ]
  },
  {
   "id": 25,
   "short": "Worst-Case Structural Analysis",
   "tier": "S",
   "title": "Worst-Case Structural Analysis",
   "authors": "Q. Zhou, J. Panetta, D. Zorin",
   "links": [
    {
     "label": "Paper (ACM)",
     "url": "https://dl.acm.org/doi/10.1145/2461912.2461967"
    }
   ],
   "year": 2013,
   "yearText": "2013",
   "venue": "ACM Transactions on Graphics 32(4), 137:1–137:12（SIGGRAPH 2013）",
   "input": "三维物体（四面体网格）与材料参数（可为各向异性），以及载荷族约束（只受正压力、压强上限 p_max、总力 F_tot、合力与合力矩为零）",
   "task": "在载荷未知时，求使最大主应力（或最大位移）最大的最坏载荷。该问题非凸，作者以近似方法求解：先做模态分析，取前 15 个模态中应力最高的 2.5% 区域作为弱区域；再以加权的应力迹替代最大主应力，使每个弱区域的问题成为线性规划，并通过一次线性求解消去位移变量。与暴力搜索结果一致，速度快 600–10000 倍；掉落测试与挤压测试中的断裂和变形位置与预测相符；并以三点弯曲测试测量三种打印材料的模量与临界应力。",
   "value": "对应 Stage 2 的 Q7（手持、运输等载荷未知场景下的最大承载力）与 Q6。① 线弹性下应力与载荷成正比，最大承载力为 F_tot × 强度 / σ_max；② 拼豆网络是离散的，每个连接的内力是载荷的线性函数，可对每个连接直接求两个小规模线性规划，无需应力迹近似，50×50 的板子可逐个连接遍历；③ 三点弯曲测试可借鉴为熨烫豆条的模量与断裂强度标定；④ 指出各向异性会改变最弱位置，提示需测量不同方向连接的强度。",
   "diff": "面向连续体有限元；只考虑压力，不考虑拉扯；以第一处达到强度视为失效，未考虑断裂后的力重新分配；模态弱区域假设未在离散网格上验证。",
   "stages": [
    "2"
   ],
   "venueShort": "SIGGRAPH (TOG)",
   "gist": "未知载荷下的最坏载荷与最大应力；模态分析加线性规划",
   "cats": [
    "algo"
   ]
  },
  {
   "id": 26,
   "short": "Synthesis of Filigrees for Digital Fabrication",
   "tier": "A",
   "title": "Synthesis of Filigrees for Digital Fabrication",
   "authors": "W. Chen, X. Zhang, S. Xin, Y. Xia, S. Lefebvre, W. Wang",
   "links": [
    {
     "label": "Paper (ACM)",
     "url": "https://doi.org/10.1145/2897824.2925911"
    }
   ],
   "year": 2016,
   "yearText": "2016",
   "venue": "ACM Transactions on Graphics 35(4), Article 98（SIGGRAPH 2016）",
   "input": "若干二维花丝基元（filigree element）与目标曲面，可附带控制方向与尺度的场",
   "task": "以骨架图（medial axis）表示花丝；先用蓝噪声投点密集放置基元以保证覆盖与连通，再在连通硬约束下以随机搜索优化基元位置，用修正 Hausdorff 距离定义的图案匹配能量（PME）衡量重叠处的外观；以 boosting 记录并复用好的局部配置；以 topology cut 按长度与靠近末梢程度的重要性分数剪去冲突分支；最后以有限元分析找出薄弱区域，先在薄弱处加入基元，再整体加厚，直至无薄弱节点。",
   "value": "对应 Stage 2 的 Q2–Q4 与 Q8。① 骨架表示适合细线状的稀疏拼豆布局；② \"由密到疏、全程保持连通\"的策略与只删除非割点的精简方式一致；③ topology cut 的重要性分数可用于决定先删哪段分支；④ 修正 Hausdorff 距离可作为结构保真项；⑤ \"先补弱、再加厚\"的顺序可减少补强所需的豆子（作者实验发现先加厚无法消除薄弱区域，先补弱后只需少量加厚）；⑥ 合成与结构优化交替迭代、在薄弱处插入新元素后重新合成的流程，可作为 Q8 材料最少布局优化的主循环；⑦ boosting 允许暂时放松连通约束以跳出局部最优，并以独立集顺序更新互不相邻的元素，便于并行。",
   "diff": "目标是外观与强度，不显式最小化材料用量；外观由基元风格定义，而非输入图像；面向连续曲面与有限元应力，而非离散网格与熔合连接。",
   "stages": [
    "2"
   ],
   "venueShort": "SIGGRAPH (TOG)",
   "gist": "稀疏连通花丝图案合成；由密到疏、保持连通、先补弱再加厚",
   "cats": [
    "design"
   ]
  },
  {
   "id": 27,
   "short": "Modeling of Bond Formation Between Polymer Filaments in the FDM Process",
   "tier": "S",
   "title": "Modeling of Bond Formation Between Polymer Filaments in the Fused Deposition Modeling Process",
   "authors": "C. Bellehumeur, L. Li, Q. Sun, P. Gu",
   "links": [
    {
     "label": "Paper",
     "url": "https://doi.org/10.1016/S1526-6125\\(04\\"
    }
   ],
   "year": 2004,
   "yearText": "2004",
   "venue": "Journal of Manufacturing Processes 6(2), 170–178",
   "input": "FDM 工艺参数（挤出温度、环境温度、丝径、对流换热系数）与 ABS 材料参数",
   "task": "将熔接分为表面接触、颈部生长、界面扩散、分子随机化四步，只模拟颈部生长（润湿）。以集总热容一维传热模型求丝的冷却温度历程，并定义临界烧结温度（ABS 为 200°C，低于此温度颈部几乎不再生长）；将温度历程代入 Pokluda 修正的 Frenkel 烧结模型，输出无量纲颈部半径 y/a。粘度由旋转流变仪测得；表面张力由热台加显微相机记录两颗颗粒的颈部生长，用恒温实验拟合、升温实验验证。以两水平全因子设计加方差分析比较各参数，发现挤出温度比环境温度重要得多，对流换热系数影响显著。",
   "value": "直接对应 Stage 3 的 S3-Q2（相邻拼豆能否连接），并服务 S3-Q1 与 S3-Q4。① \"传热模型给出温度历程、烧结模型给出颈部大小\"的两段式框架可直接迁移：给定熨斗档位与时间，估算豆子接触处的温度历程，再积分颈部生长，以颈部大小超过阈值判断是否连上；② 热台加相机的双颗粒实验与流变仪测粘度，是标定拼豆材料参数的现成流程；③ 临界烧结温度的概念可用于定义有效熨烫时间；④ 全因子设计加方差分析可用于 S3-Q1 筛选主要熨烫因素。",
   "diff": "不直接预测连接强度，只以颈部大小作为指示，需补充拉伸或悬挂实验建立强度与颈部的关系；只考虑两个颗粒且假设初始接触，不适用于原本有空隙的对角相邻豆子；FDM 为熔融后冷却，拼豆为从上方加热，且豆子尺寸大一个数量级，集总热容假设可能不成立；材料为 ABS，拼豆通常为聚乙烯。文中表面张力温度系数写作 −0.00345 N/m·K，Lou 2021 引用为 0.000345，后者更合理。",
   "stages": [
    "3"
   ],
   "venueShort": "J. Manufacturing Processes",
   "gist": "传热加烧结模型预测相邻塑料丝的颈部生长；热台实验标定",
   "cats": [
    "process"
   ]
  },
  {
   "id": 28,
   "short": "A Transient Updated Lagrangian FE Formulation for Bond Formation in FDM",
   "tier": "A",
   "title": "A Transient Updated Lagrangian Finite Element Formulation for Bond Formation in Fused Deposition Modeling Process",
   "authors": "R. Lou, H. Li, J. Zhong, C. Zhang, D. Fang",
   "links": [
    {
     "label": "Paper",
     "url": "https://doi.org/10.1016/j.jmps.2021.104450"
    }
   ],
   "year": 2021,
   "yearText": "2021",
   "venue": "Journal of the Mechanics and Physics of Solids 152, 104450",
   "input": "颗粒的初始排布与边界条件，以及随温度变化的粘度与表面张力（沿用 Bellehumeur 2004 的 ABS 参数）",
   "task": "将熔融聚合物视为高粘度、近似不可压缩、由表面张力（Young–Laplace）驱动的可变形体，以隐式更新拉格朗日有限元（Newmark 积分，颈部网格扭曲时重新划分）模拟颈部生长，形状自由演化。用 Bellehumeur 的恒温与升温实验验证（初始 y/a 取 0.2 吻合最好，并复现升温曲线的拐点）。数值实验表明：一排颗粒受邻居约束，颈部生长明显慢于两颗粒情形，最终被拉平成矩形；两层四颗粒时颈部向中心移动并挤出空隙；重力促进水平颈部、抑制竖直颈部，颗粒越大影响越大，但塌陷也越严重。",
   "value": "对应 S3-Q2、S3-Q3 与 S3-Q4。① 说明连接与否取决于局部排布：处于实心块中的豆子受四周约束，颈部生长较慢，因此连接模型应以邻居配置为输入，可为实心块、细颈、对角等配置分别标定修正系数；② 整排拉平与空隙被挤出的现象，为预测熨烫后变平、孔洞与空隙闭合（S3-Q3）提供物理依据；③ 重力的方向效应可类比熨斗压力：压力促进豆子之间的水平连接，但加剧压扁变形，构成 S3-Q4 选择熨烫参数时的取舍。",
   "diff": "二维平面应变，只做恒温，未与传热耦合；假设接触后界面立即完全愈合；计算量大，只适合离线生成修正系数，不适合放入优化循环；同样不直接给出连接强度。",
   "stages": [],
   "venueShort": "J. Mech. Phys. Solids",
   "gist": "有限元模拟多颗粒颈部生长；邻居排布与重力影响熔接",
   "cats": [
    "process"
   ]
  },
  {
   "id": 29,
   "short": "Prediction of Interlayer Strength in Material Extrusion Additive Manufacturing",
   "tier": "S",
   "title": "Prediction of Interlayer Strength in Material Extrusion Additive Manufacturing",
   "authors": "T. J. Coogan, D. O. Kazmer",
   "links": [
    {
     "label": "Paper",
     "url": "https://doi.org/10.1016/j.addma.2020.101368"
    }
   ],
   "year": 2020,
   "yearText": "2020",
   "venue": "Additive Manufacturing 35, 101368",
   "input": "打印参数（熔体温度、层高、丝宽、打印速度），在线测得的熔体压力与温度，流变数据（Cross-WLF 粘度、平台模量）",
   "task": "将层间强度建模为 σ = σ∞ · (W_bond/W) · (χ/χ∞)（χ/χ∞ 不超过 1）。接触比例由压力驱动的紧密接触模型给出：W_bond = W · R_c · (P_contact · t_p / η)^(1/5)，其中接触压力由喷头内在线流变仪实测；由于冷却很快，表面张力驱动的润湿可忽略。扩散比例由 reptation 与愈合理论给出：χ/χ∞ = (∫ dt/τ_weld(T))^(1/4)，τ_weld = η₀/(G_N⁰ · M_corr)，温度历程由二维有限差分传热模型计算，M_corr = 18 由实测强度拟合。以 16 组 HIPS 打印条件验证，预测与实测强度 R² = 0.858。发现多数强度损失来自接触不足，仅低温时扩散成为限制；短时高温比长时稍低温更有利于扩散；截面边缘冷却更快、愈合更差；并演示了基于在线传感的实时弱层检测。",
   "value": "对应 Stage 3 的 S3-Q2 与 S3-Q3，并服务 S3-Q4、S3-Q5。① \"强度 = 接触 × 扩散\"是目前最完整且经实验验证的连接强度模型，可补足 Bellehumeur 2004 只预测颈部大小的不足；② 熨烫是在熨斗压力下加热，压力驱动接触公式比表面张力润湿模型更贴近熨斗压住豆子的阶段，两者可串联：先由压力建立接触，再由表面张力在余热中继续长颈；③ 边缘愈合较差提示熨烫结果应依赖位置；④ 短时高温优于长时低温，为 S3-Q4 指明方向；⑤ 实时弱层检测可借鉴到 S3-Q5。",
   "diff": "针对 FDM 层间连接，压力由喷头产生且作用约 5–10 ms，而熨烫的压力与加热时间均长得多；材料为非晶态 HIPS，作者明确指出 PE 等半结晶聚合物的扩散受结晶抑制、界面强度还受结晶度影响，并伴随收缩与翘曲；需要在线流变仪与旋转流变仪测参数，拼豆实验需简化。",
   "stages": [
    "3"
   ],
   "venueShort": "Additive Manufacturing",
   "gist": "强度 = 压力驱动接触 × 分子扩散；实验验证的连接强度模型",
   "cats": [
    "process"
   ]
  },
  {
   "id": 30,
   "short": "Process-Structure-Property Effects on ABS Bond Strength in FFF",
   "tier": "A",
   "title": "Process-Structure-Property Effects on ABS Bond Strength in Fused Filament Fabrication",
   "authors": "A. C. Abbott, G. P. Tandon, R. L. Bradford, H. Koerner, J. W. Baur",
   "links": [
    {
     "label": "Paper",
     "url": "https://doi.org/10.1016/j.addma.2017.11.002"
    }
   ],
   "year": 2018,
   "yearText": "2018",
   "venue": "Additive Manufacturing 19, 29–38",
   "input": "ABS 打印参数（挤出温度、打印速度、层高）与打印方向（XY、ZX）",
   "task": "以两水平全因子实验设计研究\"打印参数 → 温度历程 → 截面结构 → 拉伸强度\"。用红外相机记录结合线温度，并以埋入热电偶的 ABS 块建立红外读数与温度的标定曲线，测出结合线高于 Tg 的时间；以截面光学显微照片测量相邻丝的接触长度，并按丝高归一化；以数字图像相关测应变做拉伸测试；以方差分析判断显著因素（打印速度最显著）。发现归一化接触长度超过约 0.6 后，两种打印方向的强度均稳定在约 22 MPa；速度越快接触越短、强度越低；层高的影响取决于打印方向。",
   "value": "对应 Stage 3 的 S3-Q3，并服务 S3-Q1 与 S3-Q2。① 指出对强度最关键的几何量是归一化接触长度，且存在饱和阈值，拼豆可据此以\"颈部宽度 ÷ 豆子直径\"作为 S3-Q3 的核心预测量，并标定自己的阈值，使 S3-Q2 简化为阈值判断；② 截面显微测量接触长度的方法可作为 S3-Q3 的真值测量手段，与俯视照片配合；③ 红外相机加埋入热电偶的标定方法，可用于测量熨烫时豆子的真实温度（S3-Q1）；④ 全因子设计加方差分析可用于筛选熨烫参数；⑤ 结构不必完全致密也能达到满强度，与本项目\"少用豆子\"的目标一致。",
   "diff": "只给出经验关系，没有预测接触长度或强度的物理模型；材料为 ABS，过程为挤出后冷却；不涉及孔洞闭合、外观与颜色。",
   "stages": [
    "3"
   ],
   "venueShort": "Additive Manufacturing",
   "gist": "红外测温、截面测接触长度；归一化接触长度超过 0.6 后强度饱和",
   "cats": [
    "process"
   ]
  },
  {
   "id": 31,
   "short": "An Inverse Procedural Modeling Pipeline for SVBRDF Maps",
   "tier": "A",
   "title": "An Inverse Procedural Modeling Pipeline for SVBRDF Maps",
   "authors": "Y. Hu, C. He, V. Deschaintre, J. Dorsey, H. Rushmeier",
   "links": [
    {
     "label": "Paper (ACM)",
     "url": "https://doi.org/10.1145/3502431"
    }
   ],
   "year": 2022,
   "yearText": "2022",
   "venue": "ACM Transactions on Graphics 41(2), Article 18",
   "input": "一组 SVBRDF 贴图（albedo、normal、roughness），以及少量用户笔画",
   "task": "将材质层次分解为子材质树：以加入局部噪声频谱特征的 KNN matting（用户笔画引导）或实例检测加聚类进行分割；每个子材质以多层随机相位噪声程序化；分割掩码以 PPTBF 拟合（45 万掩码库检索最近邻，再用 Powell 与贝叶斯优化分别处理连续与离散参数），实例分布以按频率随机采样表示；最后加入可优化滤波参数，以 Gram 矩阵风格损失加 SSIM 损失进行可微渲染重组。得到不依赖预设材质图、可编辑、可任意分辨率生成的程序化材质。",
   "value": "对应 Stage 3 的 S3-Q4，并服务 S3-Q3、S3-Q5。熨烫后的拼豆作品可视为由重复单元组成的材质：每颗豆为一个实例，顶面、孔洞、颈部、空隙与晕染带为子材质，其尺寸即熔合模型预测的量；外观被压缩为少量参数后，选择熨烫参数即成为低维优化（可用贝叶斯优化）；Gram 加 SSIM 损失可在不要求逐像素对齐的情况下比较预测与实拍。",
   "diff": "不涉及任何制造过程，外观参数与熨烫参数的映射需自行建立；对密集重叠元素、复杂轮廓与有语义的结构效果差。",
   "stages": [
    "3"
   ],
   "venueShort": "ACM TOG",
   "gist": "材质贴图分解为子材质与掩码并程序化；少参数、可编辑的外观模型",
   "cats": [
    "calib"
   ]
  },
  {
   "id": 32,
   "short": "Practical Inverse Rendering of Textured and Translucent Appearance",
   "tier": "B",
   "title": "Practical Inverse Rendering of Textured and Translucent Appearance",
   "authors": "P. Weier, J. Riviere, R. Guseinov, S. Garbin, P. Slusallek, B. Bickel, T. Beeler, D. Vicini",
   "links": [
    {
     "label": "Paper (ACM)",
     "url": "https://doi.org/10.1145/3730855"
    }
   ],
   "year": 2025,
   "yearText": "2025",
   "venue": "ACM Transactions on Graphics 44(4)（SIGGRAPH 2025）",
   "input": "已知几何与光照下的多视角、多光照照片",
   "task": "提出 Laplacian mipmapping：优化纹理的拉普拉斯金字塔各层，并按光线微分读取 mipmap，作为几乎无需调参、与分辨率无关的预条件方法；提出带 2D 纹理参数的可微路径追踪次表面散射，以 path replay backpropagation 并将整条散射路径的梯度合并计算，提速 20%–60%；优化有效反照率以降低非线性，出射时使用漫射边界降低方差；应用于 13 相机、14 灯 OLAT 的人脸外观重建，使用实测 IES 灯具分布，分两阶段优化。",
   "value": "作为 Stage 3 的拓展，服务 S3-Q3、S3-Q4 与 S3-Q8。拼豆为塑料且常为半透明，熔合后的光泽与透光感需次表面散射与可微渲染才能真实预测；从少量光照下的测试板照片反推 albedo、roughness、normal，可作为熔合程度的测量与校准手段；Laplacian mipmapping 可用于同时含整体图案与单颗豆细节的外观优化。",
   "diff": "不涉及制造过程；需已知几何与标定灯光；计算成本高，不适合作为只有几个参数的熨烫参数选择的主方法。",
   "stages": [
    "3"
   ],
   "venueShort": "ACM TOG (SIGGRAPH)",
   "gist": "Laplacian mipmapping；可微路径追踪次表面散射；从照片反推外观",
   "cats": [
    "calib"
   ]
  },
  {
   "id": 33,
   "short": "Optimization of FFF Process Parameters under Uncertainty",
   "tier": "S",
   "title": "Optimization of Fused Filament Fabrication Process Parameters under Uncertainty to Maximize Part Geometry Accuracy",
   "authors": "P. Nath, J. D. Olson, S. Mahadevan, Y.-T. T. Lee",
   "links": [
    {
     "label": "Paper",
     "url": "https://doi.org/10.1016/j.addma.2020.101331"
    }
   ],
   "year": 2020,
   "yearText": "2020",
   "venue": "Additive Manufacturing 35, 101331",
   "input": "FDM 工艺参数（挤出温度、挤出速度、层厚）与少量实测零件厚度",
   "task": "以热–力单向耦合有限元模型模拟打印（按线激活单元）；以拉丁超立方采样 25 组参数训练高斯过程代理模型（留一交叉验证误差小于 7%）；按 Kennedy–O'Hagan 框架将实测表示为模型预测加模型偏差加测量误差，仅用 3 组参数、每组 3 个零件，以 MCMC 校准偏差分布；以误差均值与标准差加权的稳健设计优化工艺参数，并给出误差与打印时间的 Pareto 前沿，均经实物验证。",
   "value": "对应 Stage 3 的 S3-Q8（持续更新熔合模型），并服务 S3-Q4、S3-Q5。① KOH 框架可将实测与预测之差分解为模型偏差与测量误差，上一轮后验作为下一轮先验持续更新；② 校准出的正常偏差分布可用于判定缺陷：只有超出该分布的偏差才视为缺陷；③ 稳健设计提示修改 layout 时应使连接在熨烫波动下仍大概率成立；④ 高斯过程代理加拉丁超立方采样可用少量测试板建立熨烫参数模型。",
   "diff": "优化对象为工艺参数而非设计；数据少，模型偏差取为与输入无关的常数，作者指出应发展为输入相关；零件形状简单，只关注厚度。",
   "stages": [
    "3"
   ],
   "venueShort": "Additive Manufacturing",
   "gist": "KOH 贝叶斯校准模型偏差；稳健工艺参数优化",
   "cats": [
    "calib"
   ]
  },
  {
   "id": 34,
   "short": "Data-Driven Process Optimization of FFF based on In Situ Measurements",
   "tier": "A",
   "title": "Data-Driven Process Optimization of Fused Filament Fabrication based on In Situ Measurements",
   "authors": "X. Guidetti, M. Kühne, Y. Nagel, E. C. Balta, A. Rupenyan, J. Lygeros",
   "links": [
    {
     "label": "Paper",
     "url": "https://doi.org/10.1016/j.ifacol.2023.10.1232"
    }
   ],
   "year": 2023,
   "yearText": "2023",
   "venue": "IFAC-PapersOnLine 56(2), 4713–4718",
   "input": "FDM 打印参数（打印速度、挤出倍率）与打印过程中的激光测距扫描",
   "task": "在打印头上加装激光测距传感器，逐层扫描并计算 ISO 4287 粗糙度 Ra 作为质量代理指标；验证其可重复性（变异系数 0.13%）、单线代表整层、与数字显微镜误差 7.1%；证明粗糙度与杨氏模量和拉伸强度相关；以约束贝叶斯优化在粗糙度约束下最大化打印速度，用置信阈值在保守与激进采集策略间切换，31 次实验后得到 3 倍于专家设定的合格打印速度。",
   "value": "服务 Stage 3 的 S3-Q4、S3-Q5、S3-Q8。① 以易测的代理指标（拼豆中为照片测得的颈部宽度、孔洞闭合率、表面起伏）替代破坏性测试，但需先验证代理指标与真实强度的关联；② 测量可重复性与准确性的验证流程可直接借鉴；③ 约束贝叶斯优化适合\"保证全部连通的前提下熨烫时间最短\"一类问题，也可用于主动选择下一块测试板的实验条件。",
   "diff": "优化对象为工艺参数；代理指标为全局平均值，不定位缺陷；只有两个参数。",
   "stages": [
    "3"
   ],
   "venueShort": "IFAC-PapersOnLine",
   "gist": "原位粗糙度作为质量代理指标；约束贝叶斯优化",
   "cats": [
    "calib"
   ]
  },
  {
   "id": 35,
   "short": "Improving Geometric Accuracy of 3D Printed Parts Using 3D Metrology Feedback and Mesh Morphing",
   "tier": "S",
   "title": "Improving Geometric Accuracy of 3D Printed Parts Using 3D Metrology Feedback and Mesh Morphing",
   "authors": "M. Jadayel, F. Khameneifar",
   "links": [
    {
     "label": "Paper",
     "url": "https://doi.org/10.3390/jmmp4040112"
    }
   ],
   "year": 2020,
   "yearText": "2020",
   "venue": "Journal of Manufacturing and Materials Processing 4(4), 112",
   "input": "零件 CAD 网格，以及同一参数下打印的多个牺牲件的 3D 扫描",
   "task": "打印 5 个牺牲件并以结构光扫描；以 ICP 与 CAD 配准，求每个顶点的偏差向量；对每件偏差场做 Laplacian 平滑（网格上的热扩散）去除高频噪声，再对 5 件取平均得到系统偏差场；以\"原网格减平均偏差场\"变形网格（底面固定，剔除超过 500 µm 的异常值）后重新打印。五件平均补偿使 99 分位误差降低 68% 并满足全部公差；仅用一件补偿只改善 31%，且把该件的随机缺陷反向引入了补偿件。",
   "value": "对应 Stage 3 的 S3-Q7（根据成品反向优化 layout），并服务 S3-Q8。① 偏差由系统误差与随机误差组成，只能补偿系统部分；手工熨烫随机性大，应对同一 layout 熨多份并取平均，只修改反复出现的缺陷；② 连续的反向预变形需转化为离散修改：反复断开处加桥接豆或加宽线条，反复晕染处换过渡色或留空，整体膨胀则在 Stage 1 预先缩小图案；③ 平均偏差可修正模型的系统误差，各件方差可量化熨烫随机性。",
   "diff": "补偿为连续几何变形，拼豆为离散单元；只处理几何精度，不涉及连接强度与外观。",
   "stages": [
    "1",
    "3"
   ],
   "venueShort": "J. Manuf. Mater. Process.",
   "gist": "多件扫描平均分离系统误差；反向预变形补偿",
   "cats": [
    "calib"
   ]
  },
  {
   "id": 36,
   "short": "On Iterative Pre-Compensation of 3D Laser-Printed Micro-Optical Components",
   "tier": "A",
   "title": "On Iterative Pre-Compensation of 3D Laser-Printed Micro-Optical Components Using Confocal-Optical Microscopy",
   "authors": "J. Weinacker, S. Kalt, P. Kiefer, P. Rietz, M. Wegener",
   "links": [
    {
     "label": "Paper",
     "url": "https://doi.org/10.1002/adfm.202309356"
    },
    {
     "label": "Code (Quandalf)",
     "url": "https://gitlab.kit.edu/kit/aph/AGW/quandalf.git"
    }
   ],
   "year": 2024,
   "yearText": "2024",
   "venue": "Advanced Functional Materials 34(12), 2309356",
   "input": "2.5D 微光学元件的设计高度图与打印后的共聚焦显微高度测量",
   "task": "以基底区域拟合平面校正倾斜；以高度直方图阈值分离结构与基底并求重心做粗定位；以互相关依次求旋转、横向缩放与平移完成精对齐；逐像素计算差值，只选用质量好的测量并取平均；对差值依次做异常（大梯度或大差值）标记、扩张、置空插值、边缘外推与高斯滤波；新设计 = 上一版设计 − 过滤后差值。一次补偿即显著降低误差并消除拼接缝，第二次补偿提升有限，瓶颈在测量本身。",
   "value": "服务 Stage 3 的 S3-Q5 与 S3-Q7。熨烫后的拼豆作品同为 2.5D，其流程几乎可直接用于照片：以背景校正拍摄倾斜与光照，以阈值分离豆子与空格，以互相关配准到网格，且求得的缩放系数即整体膨胀率；逐像素差值可汇总到每颗豆；作品边缘受热不同，应单独处理；\"一到两轮迭代即饱和\"的经验说明拼豆补偿只需熨少数几轮。",
   "diff": "补偿为连续高度修改；针对微米级光学元件与共聚焦测量；不涉及连接强度。",
   "stages": [
    "3"
   ],
   "venueShort": "Adv. Funct. Mater.",
   "gist": "2.5D 高度图配准、过滤、逐像素迭代预补偿",
   "cats": [
    "calib"
   ]
  },
  {
   "id": 37,
   "short": "Two-Dimensional Digital Image Correlation: A Review",
   "tier": "A",
   "title": "Two-Dimensional Digital Image Correlation for In-Plane Displacement and Strain Measurement: A Review",
   "authors": "B. Pan, K. Qian, H. Xie, A. Asundi",
   "links": [
    {
     "label": "Paper",
     "url": "https://iopscience.iop.org/article/10.1088/0957-0233/20/6/062001/pdf"
    }
   ],
   "year": 2009,
   "yearText": "2009",
   "venue": "Measurement Science and Technology 20(6), 062001，DOI 10.1088/0957-0233/20/6/062001",
   "input": "平面试件变形前后的照片（表面带随机散斑）",
   "task": "综述 2D 数字图像相关（DIC）：以随机散斑作为标记，在变形前后图像中进行子区匹配（零均值归一化互相关等），配合形函数与 Newton–Raphson 类迭代达到亚像素精度，再以局部最小二乘拟合由位移场求应变场；讨论平面试件、相机垂直、离面运动与镜头畸变等前提与误差来源。（本条未读全文，基于该综述的标准内容整理；出处信息取自 Abbott 2018 的参考文献列表。）",
   "value": "对应 Stage 3 的 S3-Q6（识别薄弱区域），并服务 S3-Q8 与 Stage 2 的力学模型验证。单张照片只能发现几何缺陷；对作品施加小载荷并拍摄前后照片，可由应变集中或相邻豆之间的相对位移识别薄弱连接，得到每个连接的刚度地图，用于验证 Stage 2 预测的最弱连接并校准\"颈部宽度 → 连接强度\"模型。豆子网格的周期性会使相关匹配错位，可喷涂可擦除的随机散斑，或直接追踪每颗豆的中心，得到豆子邻接图中各节点的位移。",
   "diff": "只测刚度与变形，不直接给出强度；2D DIC 无法处理离面弯曲，需立体 DIC。",
   "stages": [
    "2",
    "3"
   ],
   "venueShort": "Meas. Sci. Technol.",
   "gist": "2D DIC 测量面内位移与应变场",
   "cats": [
    "calib"
   ]
  },
  {
   "id": 38,
   "short": "Bayesian Calibration of Computer Models",
   "tier": "A",
   "title": "Bayesian Calibration of Computer Models",
   "authors": "M. C. Kennedy, A. O'Hagan",
   "links": [
    {
     "label": "Paper",
     "url": "https://www.asc.ohio-state.edu/statistics/comp_exp/jour.club/kennedy01.pdf"
    }
   ],
   "year": 2001,
   "yearText": "2001",
   "venue": "Journal of the Royal Statistical Society: Series B 63(3), 425–464",
   "input": "计算机模型与少量实测数据",
   "task": "提出含模型偏差项的贝叶斯校准框架：实测 = 模型预测（含待定参数）+ 模型偏差函数 \\+ 观测误差，以高斯过程表示模型偏差，联合推断参数与偏差的后验分布并用于预测。（本条未读全文，出处信息取自 Nath 2020 的参考文献列表。）",
   "value": "对应 Stage 3 的 S3-Q8，是持续更新熔合模型的理论框架原文，Nath 2020（33）为其在增材制造中的应用。模型偏差可写为熨烫条件与局部邻居配置的函数，提示模型在何处需要改进结构。",
   "diff": "为通用统计方法，不涉及具体制造过程。",
   "stages": [
    "3"
   ],
   "venueShort": "J. R. Stat. Soc. B",
   "gist": "含模型偏差项的贝叶斯校准框架（KOH）",
   "cats": [
    "calib"
   ]
  },
  {
   "id": 39,
   "short": "PAPify",
   "tier": "S",
   "title": "Image Diffusion Models Are Training-Free Pixel Art Generators If Constrained",
   "authors": "Arthus de Senneville, Adhemar de Senneville",
   "links": [
    {
     "label": "Paper",
     "url": "https://arxiv.org/abs/2611.40102"
    }
   ],
   "year": 2026,
   "yearText": "2026",
   "venue": "arXiv 2611.40102（预印本，2026-11）",
   "input": "参考图像或文本；block 宽度 p 与画布大小（网格 R×R）；固定调色板或最大颜色数",
   "task": "Training-free：两阶段推理。第一阶段生成参考图并做 PAP（下采样到 p×p 块 + 调色板量化），再部分加噪；第二阶段每 k_skip 步把模型的 clean prediction 解码、PAP、再编码，用 Full PAP Update 整体替换 clean latent 分量。按块宽 p 放大 flow shift（块平均使噪声 std 降为 1/p）。像素化只用第二阶段。调色板支持无约束、固定调色板（RGB + 饱和度加权色相距离）或最大颜色数（加权 k-means）。T4 上像素化约 5–42 s，SDXL 64×64 约 39 s，比 SD-πXL 快约 140×。",
   "value": "摘要与引言明确把 fuse-bead mosaics 列为应用；同时满足硬网格与固定调色板，正对应拼豆图纸。投影可替换为拼豆专用算子（论文结论也提出可用更复杂的 PAP 算子）；flow shift 随块宽缩放、k_skip 控制保真度与风格化的取舍，可直接借鉴。对 SD-πXL 胜率 62%、对 VectorFusion 90%（GPT 自动评审）。",
   "diff": "未找到代码；只测正方形网格；评测只用 GPT-6.1 Sol 两两比较美学，无人工评测、无语义指标；像素化 128×128 时输给 GPTImage；网格过粗或调色板颜色少（如 5 色 Merlot）时小物体被抹掉、区域合并；块宽 p<8 时 VAE 保不住细节；未建模熨烫与物理连接。",
   "stages": [
    "1"
   ],
   "venueShort": "arXiv",
   "gist": "每步投影到网格与调色板的 training-free 像素画生成",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 40,
   "short": "Constrained SD",
   "tier": "A",
   "title": "Training-Free Constrained Generation With Stable Diffusion Models",
   "authors": "S. Zampini, J. K. Christopher, L. Oneto, D. Anguita, F. Fioretto",
   "links": [
    {
     "label": "Paper",
     "url": "https://arxiv.org/abs/2502.05625"
    },
    {
     "label": "Code",
     "url": "https://github.com/RAISELab-atUVA/Constrained-Stable-Diffusion"
    }
   ],
   "year": 2025,
   "yearText": "2025",
   "venue": "NeurIPS 2025（Spotlight）",
   "input": "文本条件与约束（作者示例：孔隙率、超材料应力曲线、版权）",
   "task": "在 SDXL 采样的每一步，用投影或梯度修正把 latent 推到满足约束的范围，不需要重新训练。",
   "value": "提供把硬约束放进 diffusion 采样的通用框架，可借鉴来加入网格与色卡约束。",
   "diff": "仓库没有色卡、像素画或网格任务；示例依赖未公开的 LoRA；只做文本生成图，不接受输入图片；代码写死 CUDA。",
   "stages": [
    "1"
   ],
   "venueShort": "NeurIPS",
   "gist": "在 diffusion 采样中施加硬约束",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 41,
   "short": "Make Your Own Sprites",
   "tier": "B",
   "title": "Make Your Own Sprites: Aliasing-Aware and Cell-Controllable Pixelization",
   "authors": "Z. Wu 等",
   "links": [
    {
     "label": "Paper",
     "url": "https://dl.acm.org/doi/10.1145/3550454.3555482"
    },
    {
     "label": "Code",
     "url": "https://github.com/WuZongWei6/Pixelization"
    }
   ],
   "year": 2022,
   "yearText": "2022",
   "venue": "ACM TOG（SIGGRAPH Asia 2022）",
   "input": "图像；cell size",
   "task": "GAN：把格子结构（Structure Extractor）与抗锯齿（AliasNet）分开学习，生成 cell size 可控的像素画；提供预训练权重。",
   "value": "常用的前馈像素化基线，新论文仍拿它对比（约 0.2 s/张）。",
   "diff": "颜色由网络决定，不能使用固定色卡；非商业研究 license；不考虑实物制作。",
   "stages": [
    "1"
   ],
   "venueShort": "SIGGRAPH Asia",
   "gist": "cell 可控的 GAN 像素化",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 42,
   "short": "PixelOE",
   "tier": "B",
   "title": "PixelOE: Detail-Oriented Pixelization",
   "authors": "KohakuBlueleaf",
   "links": [
    {
     "label": "Code",
     "url": "https://github.com/KohakuBlueleaf/PixelOE"
    }
   ],
   "year": 2024,
   "yearText": "2024",
   "venue": "开源工具（无论文）",
   "input": "图像；目标尺寸 / patch size；可选颜色数",
   "task": "先按局部对比度做 outline expansion 加粗细线，再在 LAB 空间做 contrast-aware 下采样；不需要神经网络。",
   "value": "确定性、CPU 可跑的像素化下采样，可作为图纸生成的前处理。",
   "diff": "不能载入固定色卡；不考虑实物制作。",
   "stages": [
    "1"
   ],
   "venueShort": "GitHub",
   "gist": "保留细线的确定性像素化",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 43,
   "short": "pyxelate",
   "tier": "B",
   "title": "pyxelate",
   "authors": "sedthh",
   "links": [
    {
     "label": "Code",
     "url": "https://github.com/sedthh/pyxelate"
    }
   ],
   "year": 2020,
   "yearText": "2020",
   "venue": "开源工具（无论文）",
   "input": "图像；目标尺寸；颜色数或固定调色板；可选 dithering",
   "task": "按 Sobel 梯度加权把 3×3 块缩成 1 格，用 Bayesian Gaussian Mixture 学调色板。",
   "value": "可指定固定调色板的像素化工具，可作为对比基线。",
   "diff": "没有论文；不考虑实物制作。",
   "stages": [
    "1"
   ],
   "venueShort": "GitHub",
   "gist": "梯度加权下采样 + BGM 调色板",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 44,
   "short": "PixDiff-PIG",
   "tier": "B",
   "title": "PixDiff-PIG: Palette-Informed Diffusion for Pixel Art Generation",
   "authors": "Lang Li（独立研究者，上海）",
   "links": [
    {
     "label": "Paper",
     "url": "https://doi.org/10.54254/2755-2721/2026.TJ30678"
    }
   ],
   "year": 2025,
   "yearText": "2025",
   "venue": "Applied and Computational Engineering 211(1):217–224（CONF-SPML 2026 / NCAW 2025），DOI 10.54254/2755-2721/2026.TJ30678",
   "input": "训练：42k sprite，每张压成 feature bundle（k-means 量化调色板、调色板索引图、亮度通道、BLIP caption）；推理：文本提示",
   "task": "在 OKLab 空间训练小型 TinyUNet DDPM，调色板作为一等条件；采样时可选 CLIP guidance 对齐文本。FID 19.6（StyleGAN2 41.7、latent diffusion 28.4），Palette Consistency 0.82，Prompt Alignment 0.68；有像素画师用户研究。",
   "value": "把\"调色板 + 索引图\"作为生成表示，并在 OKLab 中建模颜色，可借鉴到拼豆色卡表示；可在普通硬件上训练。",
   "diff": "需要在像素画数据集上训练，换分辨率或调色板可能要重训；不是硬约束；只看到摘要和引言前半；代码未确认。",
   "stages": [
    "1"
   ],
   "venueShort": "ACE",
   "gist": "调色板约束的 diffusion 像素画",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 45,
   "short": "RD Flow 64",
   "tier": "B",
   "title": "RD Flow 64 Technical Report",
   "authors": "Retro Diffusion",
   "links": [
    {
     "label": "Paper",
     "url": "https://retrodiffusion.ai/blog/rd-flow-64-technical-report"
    },
    {
     "label": "Code",
     "url": "https://github.com/Retro-Diffusion/rd-flow-64"
    }
   ],
   "year": 2026,
   "yearText": "2026",
   "venue": "技术报告（预印本）",
   "input": "文本 prompt；可选调色板",
   "task": "flow matching 像素画生成模型，输出固定 64×64，可用 --palette 锁定颜色；README 写明支持 Apple Silicon（MPS）和 CPU。",
   "value": "可在 Mac 上跑的锁色像素画生成模型。",
   "diff": "只接受文本，不能输入照片；输出尺寸固定；权重禁止商用。",
   "stages": [],
   "venueShort": "Tech report",
   "gist": "锁色的 64×64 文本生成像素画",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 46,
   "short": "gan-pixel-art-translation",
   "tier": "B",
   "title": "gan-pixel-art-translation",
   "authors": "未确认（本科毕设）",
   "links": [
    {
     "label": "Code",
     "url": "https://github.com/kaanismen/gan-pixel-art-translation"
    }
   ],
   "year": 2025,
   "yearText": "2025",
   "venue": "本科毕业项目（非论文）",
   "input": "照片",
   "task": "基于 SD-Turbo 一步 diffusion + LoRA 的照片到像素画翻译，调色板作为 loss 项。",
   "value": "前馈照片到像素画翻译的近期尝试。",
   "diff": "色卡只是 loss，不是硬约束；只支持 CUDA；像素画权重未说明会发布。",
   "stages": [
    "1"
   ],
   "venueShort": "GitHub",
   "gist": "一步 diffusion 照片到像素画翻译",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 47,
   "short": "CycleGAN Image-to-Pixel-Art",
   "tier": "B",
   "title": "Image-to-pixel-art Translation Based on CycleGAN",
   "authors": "Yifei Hang（University of Washington）",
   "links": [
    {
     "label": "Paper",
     "url": "https://doi.org/10.54254/2753-8818/2025.20028"
    }
   ],
   "year": 2025,
   "yearText": "2025",
   "venue": "Theoretical and Natural Science 83(1):110–117（CICIAP 2025 会议论文集），DOI 10.54254/2753-8818/2025.20028",
   "input": "真实风景照片（非配对的风景集与像素画集）",
   "task": "PL-CycleGAN：用 CycleGAN（adversarial + cycle consistency + identity loss）做风景照片到像素画的非配对翻译。FID 85.472、KID 0.0366，比插值下采样分别低 52.46% 和 64.98%。",
   "value": "前馈像素化的一个近期 baseline；说明简单下采样不能得到像素画，需要改形状和颜色。",
   "diff": "与 Kuang 2021（IMCEC）不是同一篇；只针对风景；不能指定网格或色卡，没有硬约束；只用 FID/KID 评价；代码未确认；只看到前 3 页正文。",
   "stages": [
    "1"
   ],
   "venueShort": "Theor. Nat. Sci.",
   "gist": "PL-CycleGAN 风景照片到像素画",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 48,
   "short": "AOP",
   "tier": "B",
   "title": "An Art-Oriented Pixelation Method for Cartoon Images",
   "authors": "Peng Lei, Shuchang Xu, Sanyuan Zhang（浙江大学、杭州师范大学）",
   "links": [
    {
     "label": "Paper",
     "url": "https://link.springer.com/content/pdf/10.1007/s00371-022-02763-0.pdf"
    }
   ],
   "year": 2024,
   "yearText": "2024",
   "venue": "The Visual Computer 40:27–39（2024），DOI 10.1007/s00371-022-02763-0",
   "input": "二维卡通图像（测试用 1080×1080，北京 Dailybread 提供）；输出宽高",
   "task": "非学习、迭代：先按输出尺寸划分像素块（块宽 Gpixel 取整），Canny + findContours 提取轮廓并用众数估计主轮廓线宽 Wline；按 Wline 与 Gpixel、块对角线 Gdiagonal 的关系选\"线\"或\"色块\"方案；以 50% 覆盖率阈值模仿手工抗锯齿；每块用 k-means（k=2 或 3）取色，以 HSV 的 V 值定 real color；再按\"像素线按几何比例逐级增减\"（如 3-2-1-2-3）美化线条。",
   "value": "把像素画画师规则（50% 覆盖、线条台阶逐级增减、real/imaginary color）写成显式算法，可借鉴到拼豆图纸的轮廓处理；无需训练、可任意尺寸。25 人打分：64×64 时 AOP 7.464、PixelMe 6.04、画师 7.712。",
   "diff": "只适用于二维卡通；对立体感强、渐变多、细节多的图失败（论文自报）；不支持指定色卡（颜色由每块 k-means 决定）；用户研究参与者大多不懂像素画；代码未确认。",
   "stages": [
    "1"
   ],
   "venueShort": "The Visual Computer",
   "gist": "把画师规则写成算法的卡通图像素化",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 49,
   "short": "tramage",
   "tier": "A",
   "title": "tramage",
   "authors": "M. Semoglou",
   "links": [
    {
     "label": "Paper",
     "url": "https://zenodo.org/records/23375118"
    },
    {
     "label": "Code",
     "url": "https://github.com/MichailSemoglou/tramage"
    }
   ],
   "year": 2026,
   "yearText": "2026",
   "venue": "Zenodo v0.2.0（预印本，2026-10）",
   "input": "图像（已缩到目标尺寸）+ 固定调色板",
   "task": "针对设计师指定的小调色板做 error diffusion，按调色板在 Oklab 中的协方差几何重新分配量化误差。作者自报 S-CIELAB ΔE 中位数最多降低 21%。",
   "value": "原生支持固定调色板的量化步骤，可接在下采样之后。",
   "diff": "不做下采样；抖动在小尺寸拼豆上可能产生零散单颗；未经同行评审。",
   "stages": [
    "1"
   ],
   "venueShort": "Zenodo",
   "gist": "固定调色板的 Oklab error diffusion",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 50,
   "short": "CE-KMeans",
   "tier": "B",
   "title": "Color quantization with CIEDE2000 K-means",
   "authors": "未确认",
   "links": [
    {
     "label": "Code",
     "url": "https://github.com/Dengyanzhao/color-quantization-metric-divergence"
    }
   ],
   "year": null,
   "yearText": "未确认",
   "venue": "未确认",
   "input": "图像 + 颜色数 K",
   "task": "在 K-means 的分配步骤中使用完整 CIEDE2000 色差，报告平均 CIEDE2000 比 RGB K-means 低 14.9%。",
   "value": "可用于从大色卡中选出 K 色子集。",
   "diff": "不支持固定调色板；作者与发表信息未确认。",
   "stages": [
    "1"
   ],
   "venueShort": "GitHub",
   "gist": "CIEDE2000 距离的 K-means 量化",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 51,
   "short": "LSID",
   "tier": "B",
   "title": "LSID image downsampling",
   "authors": "未确认",
   "links": [
    {
     "label": "Paper",
     "url": "https://arxiv.org/html/2510.24334"
    }
   ],
   "year": 2025,
   "yearText": "2025",
   "venue": "arXiv 2510.24334（预印本）",
   "input": "图像 + 目标尺寸",
   "task": "图像下采样方法。",
   "value": "分辨率变换的近期工作。",
   "diff": "代码未确认；不处理调色板。",
   "stages": [
    "1"
   ],
   "venueShort": "arXiv",
   "gist": "图像下采样",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 52,
   "short": "SAID",
   "tier": "B",
   "title": "SAID image downsampling",
   "authors": "未确认",
   "links": [
    {
     "label": "Paper",
     "url": "https://arxiv.org/abs/2510.22551"
    }
   ],
   "year": 2025,
   "yearText": "2025",
   "venue": "arXiv 2510.22551（预印本）",
   "input": "图像 + 目标尺寸",
   "task": "图像下采样方法。",
   "value": "分辨率变换的近期工作。",
   "diff": "代码未确认；不处理调色板。",
   "stages": [
    "1"
   ],
   "venueShort": "arXiv",
   "gist": "图像下采样",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 53,
   "short": "proper-pixel-art",
   "tier": "B",
   "title": "proper-pixel-art",
   "authors": "未确认",
   "links": [
    {
     "label": "Code",
     "url": "https://pypi.org/project/proper-pixel-art/"
    }
   ],
   "year": 2025,
   "yearText": "2025",
   "venue": "开源工具（无论文）",
   "input": "AI 生成的伪像素画",
   "task": "自动检测网格，把网格不整齐的伪像素画恢复为真实分辨率的像素画，颜色数可控。",
   "value": "网格恢复工具。",
   "diff": "针对 AI 伪像素画，不处理普通照片；固定调色板未确认。",
   "stages": [],
   "venueShort": "PyPI",
   "gist": "伪像素画网格恢复",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 54,
   "short": "pixel-art-fixer",
   "tier": "B",
   "title": "pixel-art-fixer",
   "authors": "Retro Diffusion",
   "links": [
    {
     "label": "Code",
     "url": "https://github.com/Retro-Diffusion/pixel-art-fixer"
    }
   ],
   "year": 2026,
   "yearText": "2026",
   "venue": "开源工具（无论文）",
   "input": "AI 生成的伪像素画",
   "task": "自动检测并对齐网格，颜色取自原图。",
   "value": "网格修复工具。",
   "diff": "不处理普通照片；不能指定调色板。",
   "stages": [],
   "venueShort": "GitHub",
   "gist": "伪像素画网格对齐",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 55,
   "short": "Co-Dithering",
   "tier": "A",
   "title": "Co-Dithering for Jacquard Knitting",
   "authors": "Yue Xu（University of Washington）, James McCann（CMU）",
   "links": [
    {
     "label": "Paper",
     "url": "https://dl.acm.org/doi/10.1145/3745778.3766646"
    },
    {
     "label": "Code",
     "url": "https://github.com/textiles-lab/knit-dithering"
    }
   ],
   "year": 2025,
   "yearText": "2025",
   "venue": "ACM SCF 2025，DOI 10.1145/3745778.3766646",
   "input": "正面与背面两张目标图 + 可选纱线颜色（拍照测色）+ 两个窗口参数 U（use-within）、X（cross-within）",
   "task": "把双面 Jacquard 针织写成约束优化：最小化 OKLab 色差，约束为每 U 针内每种纱线都要用到（防长浮线）、每 X 针内至少一次换床（防两层分离）；逐行动态规划求精确最优解，复杂度 O(U^|Y| X |Y| w h)；行间加 Floyd–Steinberg 式误差扩散；自动挑选最优纱线子集。默认 U=9、X=24。",
   "value": "\"固定材料色 + 局部制造约束 + 逐行 DP 求最优 dithering\"的范式可直接借鉴到拼豆（色卡、库存、连通性约束）；颜色数变多在约束下反而变差，提示约束与色数要联合考虑；测色流程（光箱拍照 + 线性化）可参考。",
   "diff": "面向针织，不涉及热熔合；约束只在单行内，误差扩散只在行间，行内无扩散；状态空间随纱线数和 U 指数增长（U=11、9 色已耗尽 96GB 内存）；没有 gamut mapping；有\"另一面图像的残影\"问题；代码为非商业 license。",
   "stages": [
    "1"
   ],
   "venueShort": "SCF",
   "gist": "带制造约束的最优 dithering",
   "cats": [
    "design"
   ]
  },
  {
   "id": 56,
   "short": "Beadle",
   "tier": "A",
   "title": "Beadle",
   "authors": "The Hybrid Atelier",
   "links": [
    {
     "label": "Project",
     "url": "http://hybridatelier.cearto.com/projects/106-beadle"
    },
    {
     "label": "Code",
     "url": "https://github.com/The-Hybrid-Atelier/perler-sim"
    }
   ],
   "year": 2026,
   "yearText": "2026",
   "venue": "Creativity & Cognition 2026（Honorable Mention）",
   "input": "无图像输入（3D 打印拼豆工具包）",
   "task": "用 3D 打印的 fuse beads 帮助用户理解热塑性材料性质，采用动手工作流而非 simulation-based modeling。",
   "value": "唯一专门研究 fuse beads 的论文。",
   "diff": "不做图像导入，也不做熔合模拟。",
   "stages": [],
   "venueShort": "C&C",
   "gist": "3D 打印拼豆与热塑材料理解",
   "cats": [
    "design"
   ]
  },
  {
   "id": 57,
   "short": "Stacked-Filament Colour Prediction",
   "tier": "A",
   "title": "Predicting Stacked-Filament Color from Independently Measured Filament Properties",
   "authors": "Garnet Liu",
   "links": [
    {
     "label": "Paper",
     "url": "https://engrxiv.org/preprint/view/7794"
    }
   ],
   "year": 2026,
   "yearText": "2026",
   "venue": "engrXiv（预印本）",
   "input": "每种 filament 的 nominal RGB 与逐通道透射距离（单材料 staircase 测得）；只有标量 TD 时再加一块双背景校准板；手机或 RAW 相机照片",
   "task": "解析前向模型：单层透射 T=10^(−d/TD)（逐通道）或 exp(−(αs/TD + kc·A)·d)，再用 loss-allocation 叠层规则合成颜色。透明板上不拟合任何参数：18.6 vs 47.2 ΔE00（降 42–60%）；5 种任意新 filament 只拟合 8 个标量，780 格 6.9 ΔE00；ColorChecker 实测 16.69 vs 社区 TD-table 公式 30.92。",
   "value": "\"每种材料单独测一次 + 共享前向模型预测任意组合\"的思路，可直接对应拼豆的熔合模型标定；手机拍摄 + 双背景板 + ΔE00 评价流程可复用；只换叠层规则误差就差 10 ΔE00，说明合成规则本身要单独验证。",
   "diff": "面向 FDM 叠层透射，不是拼豆的熔合与形变；系数是与打印/拍摄条件绑定的有效值（sRGB 编码域），不是物理量；固定 CMYWK 色板上校准过的单系数标量模型误差相当（15.91 vs 15.96）；论文称代码与数据在项目仓库，但未给链接；未经同行评审。",
   "stages": [
    "0"
   ],
   "venueShort": "engrXiv",
   "gist": "打印颜色的解析前向模型与校准",
   "cats": [
    "calib"
   ]
  },
  {
   "id": 58,
   "short": "Voxify3D",
   "tier": "A",
   "title": "Voxify3D: Pixel Art Meets Volumetric Rendering",
   "authors": "Huang 等",
   "links": [
    {
     "label": "Paper",
     "url": "https://openaccess.thecvf.com/content/CVPR2026/html/Huang_Voxify3D_Pixel_Art_Meets_Volumetric_Rendering_CVPR_2026_paper.html"
    },
    {
     "label": "Code",
     "url": "https://github.com/yichuanH/Voxify3D_official"
    }
   ],
   "year": 2026,
   "yearText": "2026",
   "venue": "CVPR 2026",
   "input": "3D mesh",
   "task": "把 3D mesh 转成体素像素画，用 Gumbel-softmax 选颜色，调色板由聚类得到。",
   "value": "离散颜色选择的 3D 相邻工作。",
   "diff": "输入为 mesh；不考虑实物制作。",
   "stages": [],
   "venueShort": "CVPR",
   "gist": "3D 体素像素画",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 59,
   "short": "PixelBench",
   "tier": "A",
   "title": "PixelBench（Image-to-Pixel 任务）",
   "authors": "Zhang 等",
   "links": [
    {
     "label": "Paper",
     "url": "https://arxiv.org/abs/2611.02540"
    },
    {
     "label": "Code",
     "url": "https://github.com/HaoquanZhang/PixelBench"
    }
   ],
   "year": 2026,
   "yearText": "2026",
   "venue": "arXiv 2611.02540（预印本）",
   "input": "方法输出的 16² / 32² / 64² 网格 + 2–8 色调色板 index 图",
   "task": "像素化评测协议：100 张 ImageNet 图，用 SigLIP / DINOv2 相似度、Top-1 检索、Valid rate 与 Flat rate 打分；基线含简化版 PIA。",
   "value": "可借用的像素化评测协议。",
   "diff": "调色板为自由 2–8 色，不是实际色卡；基线不含 MYOS 与 PixelOE。",
   "stages": [
    "1"
   ],
   "venueShort": "arXiv",
   "gist": "像素化评测基准",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 60,
   "short": "APIP",
   "tier": "A",
   "title": "Automatic Portrait Image Pixelization",
   "authors": "Y. Shang, H.-C. Wong；Macau University of Science and Technology",
   "links": [
    {
     "label": "Paper",
     "url": "https://doi.org/10.1016/j.cag.2021.01.008"
    }
   ],
   "year": 2021,
   "yearText": "2021",
   "venue": "Computers & Graphics 95, 47–59，DOI 10.1016/j.cag.2021.01.008",
   "input": "人像照片",
   "task": "将真人照片自动转换为边缘清晰、颜色有限的像素画，并由算法自动决定输出尺寸与调色板大小。以 SLIC 超像素进行降采样，以 FISODATA 从单一颜色开始分裂提取调色板；加入超像素重排序使网格趋于 4 邻接，以 Viola-Jones 检测眼睛，使种子点落在眼睛中心并由眼睛占画面比例决定输出分辨率，以双边滤波减少边缘中间色，以 Sobel 加开运算增强鼻子区域。87 人有效的用户实验中，人像结果明显受偏好；局限为强光或暗光下轮廓丢失、调色板受环境光影响、前景与背景颜色接近时边缘不清。",
   "value": "对应第 1 步图纸初始化与第 2 步视觉重要性图 V。① 关键特征（眼睛）落在格子中心，可转化为调整图片缩放与平移、使五官对齐钉位；② 提色前的双边滤波可减少边缘杂色豆；③ 只对特定部位做局部增强，与 V 中的用户标注思路一致；④ 以重复题检查一致性的用户实验设计。",
   "diff": "输出为不规则超像素后再对齐，调色板取自原图而非固定调色板，不满足网格与调色板硬约束；与 #15 同属 SLIC 路线；不涉及制造与结构。",
   "stages": [
    "1",
    "2"
   ],
   "venueShort": "Computers & Graphics",
   "gist": "人像像素化；五官对齐网格、自动定输出尺寸",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 61,
   "short": "Pixelator",
   "tier": "A",
   "title": "Pixelating Vector Line Art",
   "authors": "T. C. Inglis, C. S. Kaplan；University of Waterloo",
   "links": [
    {
     "label": "Paper",
     "url": "https://diglib.eg.org/items/3468d785-2fb6-498f-8947-e1fc587f6675"
    }
   ],
   "year": 2012,
   "yearText": "2012",
   "venue": "NPAR 2012",
   "input": "矢量线稿（三次 Bézier 路径）",
   "task": "将矢量线稿（三次 Bézier 路径）像素化为单像素宽的线条，并遵循像素画师的画线约定：线条由水平或竖直的 span 在对角处相连，直线要求 span 相同，斜率单调的曲线要求 span 的宽和高都单调；违反时出现 jaggies，曲线转向处突出的单个像素称为 blip。方法先按局部极值与不可导点把路径切成光滑单调段；把各段端点平移到像素中心并做非均匀缩放以去除 blip（足够直的短段替换为直线）；用曲线与网格线的交点求折线近似；对无拐点的段按斜率排序重组以去除 jaggies。用户实验分绘制与评分两阶段：148 人在 20×20 和 30×30 网格上手绘 8 张图，200 人做两两比较（好看程度与相似度），统计检验得到 Pixelator 优于 Illustrator、Photoshop 及各组人类平均。局限：不考虑拓扑，密集曲线平移后可能合并；锐角、对称、极低分辨率（如 15×15）下的取舍无法处理；斜率 1 与 1/2 相邻时排序反而产生 jaggie。",
   "value": "① 给出像素画线条约定的明确定义（span 对角相连、span 单调、blip），可作为第 2 步线条视觉质量的评价项；② 用于线稿 / 卡通输入的描边初始化；③ 两阶段用户实验与两两比较的统计检验方法。",
   "diff": "线条约定要求 span 只在对角处相连，即单像素宽的斜线依靠 8 邻接；拼豆的对角接触是否熔合待标定（𝒩），视觉约定与结构连通可能冲突；只处理线稿，不涉及填色、调色板与制造。",
   "stages": [
    "1",
    "2"
   ],
   "venueShort": "NPAR",
   "gist": "像素画画线约定（span、jaggies、blip）的形式化；单像素宽线依赖对角连接",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 62,
   "short": "Superpixelator",
   "tier": "A",
   "title": "Rasterizing and Antialiasing Vector Line Art in the Pixel Art Style",
   "authors": "T. C. Inglis, D. Vogel, C. S. Kaplan；University of Waterloo",
   "links": [
    {
     "label": "Paper",
     "url": "https://doi.org/10.1145/2486042.2486044"
    }
   ],
   "year": 2013,
   "yearText": "2013",
   "venue": "NPAR 2013",
   "input": "矢量线稿与几何形状；可选有限灰阶调色板",
   "task": "在 Pixelator（#40）基础上，将矢量线稿以像素画风格栅格化并支持\"手工抗锯齿\"。列出低分辨率栅格化的四类瑕疵：blip、missing pixels、extra pixels（含 L 形拐角与像素团）、jaggies（span 斜率未按曲线 slope order 排列）。改进：① 包围盒调整——对候选包围盒按对称、尺寸、位置、锐角落在像素中心、宽高比的加权代价（k_s=10000, k_d=40, k_p=1, k_a=10, k_r=1）择优，保持对称与锐角；② 在拐点处也切分并修正切线以避免斜率不连续；③ 部分排序——以 C = 3D_p + 3D_s + S（位置偏差、斜率偏差、已排序 span 对数）为代价，通过移动、拆分、合并像素的贪心局部搜索去除 jaggies 并限制偏离（50×50 以内 10 步内收敛）；先去掉同时有水平和竖直邻居的多余像素；④ 手工抗锯齿——水平、竖直、斜率 ±1 线不抗锯齿，其余以 0.75 粗细超采样、按行列不透明度之和归一化\"视觉粗细\"、量化到有限灰阶后再归一化。评估：24 个旋转几何形状，两位职业像素画师评价，不抗锯齿结果优于 Java2D、Illustrator、CorelDRAW，与手绘相当；画师指出直线应使用重复的 span 模式（如 {1,1,2}），且画师会用 L 形拐角表现钝角。局限：每条路径独立处理，路径相接处产生像素团；未处理路径间的整体拓扑。",
   "value": "① 加权代价 + 邻域贪心搜索（移动、拆分、合并像素且保持连通）与第 2 步联合优化的局部搜索形式相近，可直接参考其邻域定义；② 包围盒对称 / 尺寸 / 锐角的代价项可用于第 1 步放置（缩放与平移）；③ 瑕疵分类（blip、多余像素、jaggies）可作为第 2 步线条视觉评价项；④ 有限颜色的手工抗锯齿 + 视觉粗细归一化，可用于拼豆描边过渡色的设计。",
   "diff": "只处理线稿；\"多余像素\"定义为可删除而不断开 8 连通的像素，删除后线条只靠对角相连，与拼豆对角熔合待标定（𝒩）的结构要求冲突，而画师保留的 L 形拐角反而对结构有利；抗锯齿的中间色在拼豆熨烫后可能与晕染叠加；不涉及调色板约束与制造。",
   "stages": [
    "1",
    "2"
   ],
   "venueShort": "NPAR",
   "gist": "像素画线稿栅格化：对称保持、部分排序去 jaggies、手工抗锯齿",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 63,
   "short": "Pixel2Brick",
   "tier": "S",
   "title": "Pixel2Brick: Constructing Brick Sculptures from Pixel Art",
   "authors": "M.-H. Kuo, Y.-E. Lin, H.-K. Chu, R.-R. Lee, Y.-L. Yang；National Tsing Hua University, University of Bath",
   "links": [
    {
     "label": "Paper",
     "url": "https://doi.org/10.1111/cgf.12772"
    }
   ],
   "year": 2015,
   "yearText": "2015",
   "venue": "Computer Graphics Forum 34(7), 339–348（Pacific Graphics 2015），DOI 10.1111/cgf.12772",
   "input": "像素画；26 色 LEGO 调色板；单位宽度标准砖",
   "task": "由像素画自动生成可实际搭建、可自立的 2.5D LEGO 砖雕（单位宽度砖逐层堆叠，深度一致）。设计准则分三类：平衡（可自立）、外观（逼近原图颜色分布）、稳定（偏好大砖；相邻层覆盖竖缝；覆盖砖的中点尽量对准竖缝，改编自 Gower 的六条启发式）。流程：① 平衡——以底行像素为支撑线、像素平均位置为质心做投影检查；不平衡时先 ARAP 变形把部分局部最低点拉平以延长支撑线（最大化 E_supp = L_supp / E_distort），再迭代水平移动控制点平移质心（最大化 Δcentroid / E_distort，E_distort > 0.2 或单步超 2 像素即停），极端时加支撑杆；② 颜色映射——flood fill 得连通色块，映射到 26 色 LEGO 调色板，以 MRF 形式 E_data（面积加权色差）+ α·E_smooth（w_ij = exp(‖c_i − c_j‖/5)，α = 0.5，CIELAB）用多标签 graph cut 求解，优于最近邻；③ 悬空部分消除——建图（竖直相邻，或水平相邻且同色），最大连通分量为主体，其余为悬空部分，沿边界以 2×2 窗口按四类模式穷举改色 / 加像素操作，最小化 E = 1.0·改动像素数 + 1.0·与四邻色差 + 0.5·引入非法砖；④ 砖块布局——每层同色水平段的切分作为 cutting-stock 问题用 ILP 求解（少切、大砖），竖缝位置用随机优化最小化 E_seam = 1·Σ S(x_i) + 1000·新悬空数，S = |L_l − L_r|/(L_l + L_r)（未覆盖为 1），15 个候选取最优。共 116 个结果，约 50% 原图不平衡（其中 75% 只需延长支撑线，8% 需移动质心）；实物搭建验证；与 BS、CA、GB 比较竖缝覆盖更好、大砖更多；64×64 图平衡约 20 s，其余 < 1 s。局限：砖块宽高比不为 1 导致拉伸；细部即使连通仍可能脆弱（建议引入物理仿真）；变形与改色可能打断描边；假设砖块数量无限。",
   "value": "与 Bead 问题结构最接近的已有工作（像素画 → 实物，同时满足外观与结构）。① 连通图定义\"竖直相邻或水平同色相邻\"对应拼豆的邻接 𝒩，主体 / 悬空部分检测可直接作为第 2 步连通 gate；② 2×2 窗口的局部修补 + 以改动数和色差为代价，可作为悬空 / 断裂的修复算子；③ MRF + graph cut 的平滑颜色映射可替代第 1 步的最近邻量化，并处理固定调色板；④ 明确指出像素画的黑色描边与 dithering 会导致结构断开，与拼豆的视觉—结构冲突相同；⑤ 平衡检查与小变形的思路可用于立体或立放拼豆。",
   "diff": "LEGO 靠凸点与砖块覆盖连接，结构是逐层砖缝问题；拼豆靠熨烫熔合，连通取决于熔合模型 𝓕、对角熔合与熨烫噪声 δ；颜色在 LEGO 中不影响连接（同色才能合并为一块砖），拼豆中颜色与熔合无关但存在晕染；无标定与物理回合。",
   "stages": [
    "1",
    "2"
   ],
   "venueShort": "Pacific Graphics (CGF)",
   "gist": "像素画→LEGO 实物；平衡、graph cut 颜色映射、悬空部分检测与修补",
   "cats": [
    "design"
   ]
  },
  {
   "id": 64,
   "short": "Feature-Aware Pixel Art Animation",
   "tier": "B",
   "title": "Feature-Aware Pixel Art Animation",
   "authors": "M.-H. Kuo, Y.-L. Yang, H.-K. Chu；National Tsing Hua University, University of Bath",
   "links": [
    {
     "label": "Paper",
     "url": "https://doi.org/10.1111/cgf.13038"
    }
   ],
   "year": 2016,
   "yearText": "2016",
   "venue": "Computer Graphics Forum 35(7), 411–420（Pacific Graphics 2016），DOI 10.1111/cgf.13038",
   "input": "一张像素画；用户设定的关键帧",
   "task": "由一张像素画生成关键帧动画。预处理：提取近黑色（RGB 阈值 20）特征像素，以 8 邻域内端点 / 交叉点为终端把像素分组为特征线并向量化为折线；嵌入 Delaunay 三角网格，用 ARAP 变形设定关键帧、ARAP 插值生成中间帧，Bresenham 栅格化得到初始序列。优化：目标为加权和 E = w_so·E_so + w_sc·E_sc + w_qs·E_qs + w_qj·E_qj + w_tc·E_tc（1.0, 0.5, 1.0, 0.5, 2.0），分别为转角函数方向相似、10× 高分辨率覆盖率、spiky（不合理局部极值）、jaggy（相邻三 span 斜率非单调计数）、相邻帧以 span 级编辑距离衡量的时间一致性；以像素级 add / delete / shift / merge / split 算子贪心下降，先优化单条特征线（固定交叉点），再在 8 邻域内扰动交叉点；最后按变形后的原图最近邻填色。31 个动画示例；50 人 × 15 例用户实验中显著优于最近邻、覆盖率降采样与 Superpixelator（p < 0.01）。局限：强抗锯齿输入难以提取特征线；不建模特征线间空间关系（相邻线可能合并）；不保持对称；不支持拓扑变化。",
   "value": "① 加权多项能量 + 像素级算子贪心局部搜索 + 消融实验，是第 2 步联合优化的又一实现参考，其\"先单线、后交叉点\"的分层搜索可用于保持拓扑；② spiky / jaggy 的可计算定义可作为线条视觉项；③ 以编辑操作代价衡量两张像素图差异的思路，可用于比较设计图与熨烫后扫描图。",
   "diff": "任务是动画与时间一致性，与静态图纸无关；只优化黑色描边，填色为最近邻；特征线按 8 邻接组织，同样依赖对角连接；不涉及调色板与制造。",
   "stages": [
    "2"
   ],
   "venueShort": "Pacific Graphics (CGF)",
   "gist": "像素画动画；特征线多项能量 + 像素算子局部搜索",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 65,
   "short": "Interactive Depixelization (Spring)",
   "tier": "B",
   "title": "Interactive Depixelization of Pixel Art through Spring Simulation",
   "authors": "M. Matusovic, A. D. Parakkat, E. Eisemann；TU Delft 等",
   "links": [
    {
     "label": "Paper",
     "url": "https://doi.org/10.1111/cgf.14743"
    }
   ],
   "year": 2023,
   "yearText": "2023",
   "venue": "Computer Graphics Forum 42(2), 51–60，DOI 10.1111/cgf.14743",
   "input": "像素画；可选用户交互（连接、锐角、平滑）",
   "task": "将像素画交互式地转换为矢量图（反方向任务）。① 聚类：在 1 环邻域内按 RGB 欧氏距离阈值建相似图；对角边与反对角边交叉时，用单一规则消歧——删除两边后保留连接到较小连通分量的那条边（避免留下孤立碎片），用户可手动增删连接。② 路径生成：沿簇边界放置角点与边点（每条像素边 3 个），对角相连处把角点拆成两个以表达连接。③ 弹簧模拟：原位力 F_O（刚度 K_O，角点 / 边点分别设置）、邻居拉力 F_N（K_N，平滑）、面积保持力 F_A（防收缩），自适应步长迭代至最大力小于阈值；用户用笔刷逐点修改 K_O（锐角）与 K_N（平滑）。④ 输出：Bézier 拟合、曲线分组、按包含关系分层、簇平均色重新上色。消融显示缺 F_O 会变圆鼓、缺 F_A 小区域收缩。10 人用户实验（交互性、可编辑性、视觉质量）：自动结果与 Inkscape 相当、略逊于 DPA，交互后优于各方法，每图交互 1–3 分钟。",
   "value": "① 明确指出像素画的连接关系（尤其对角连接）本身有歧义，需用户或规则消歧，可支撑\"对角连接需单独建模 / 标定\"的论述；② \"删交叉对角边、保留避免孤立碎片的那条\"这一规则可直接用于第 2 步连通性判断中对角接触的取舍；③ 面积保持 + 原位约束的弹簧模型，可参考用于熨烫收缩 / 形变的简化模拟（𝓕）；④ 少量点击即可修改锐角与平滑的交互方式，可用于 V 的用户标注界面。",
   "diff": "方向相反（像素 → 矢量），输出不受网格与调色板约束；对角连接在此为视觉解释问题，而在拼豆中是物理熔合问题；不涉及制造。",
   "stages": [
    "2"
   ],
   "venueShort": "CGF",
   "gist": "像素画→矢量；对角连接消歧 + 弹簧模拟 + 交互",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 66,
   "short": "Deep Unsupervised Pixelization",
   "tier": "B",
   "title": "Deep Unsupervised Pixelization",
   "authors": "C. Han, Q. Wen, S. He, Q. Zhu, Y. Tan, G. Han, T.-T. Wong；South China University of Technology, The Chinese University of Hong Kong",
   "links": [
    {
     "label": "Paper",
     "url": "https://doi.org/10.1145/3272127.3275082"
    }
   ],
   "year": 2018,
   "yearText": "2018",
   "venue": "ACM TOG 37(6), Article 243（SIGGRAPH Asia 2018），DOI 10.1145/3272127.3275082",
   "input": "卡通图 / 照片（无配对训练数据）",
   "task": "以无配对数据（网上收集 900 张卡通图 + 900 张像素画）训练卡通图 → 像素画的网络。级联三个子网络：GridNet（卷积 + 残差块，输出 1/4、3/16、1/8 三个尺度的网格化初始结果）、PixelNet（全卷积，生成锐利边缘与抽象化内容）、DepixelNet（结构同 PixelNet，像素画 → 卡通图）。双向训练（C → P → C′，P → C → P′），损失为 GAN + L1（颜色）+ 梯度（边缘）+ mirror loss（GridNet 与 DepixelNet 对应层特征图、输入与重建之间的 L1，使网络可逆）。网络输出与输入同分辨率、呈约 1/6 的像素外观，再以多数投票降采样得到真正的低分辨率结果。与 bicubic、Perceptual、Content-adaptive（#16）、Gerstner 等比较：边缘最锐利、细线（眼睛、描边）被\"放大\"保留；消融显示去掉梯度、mirror、GAN 或多尺度都会变差，CycleGAN 会学到网格线伪影。训练约 12 小时（GTX 1080 Ti），推理约 0.6 s。局限：输出尺度固定为 1/6（需先缩放输入）；GAN 带来不可预测伪影；颜色不保证与原图一致；无调色板约束（照片需另做 16 色 k-means）。",
   "value": "① 学习式像素化的代表方法，可作为第 1 步初始化的一个基线；② 梯度损失与\"细边缘放大\"说明少数色（描边）在降采样中易被周围多数色吞没，对应拼豆中细描边的保留问题；③ 多数投票把高分辨率输出落到网格上的后处理，可用于将任意生成结果落到钉板网格；④ 指出画师会改变结构和颜色、不严格忠于原图，因此配对数据难以获得。",
   "diff": "无固定调色板与颜色数约束，颜色可能偏移；输出尺度固定；GAN 伪影不可控；不涉及连通、熔合与制造。",
   "stages": [
    "1"
   ],
   "venueShort": "SIGGRAPH Asia (TOG)",
   "gist": "无配对 GAN 像素化；双向级联网络 + mirror loss",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 67,
   "short": "VectorFusion",
   "tier": "A",
   "title": "VectorFusion: Text-to-SVG by Abstracting Pixel-Based Diffusion Models",
   "authors": "A. Jain, A. Xie, P. Abbeel；UC Berkeley",
   "links": [
    {
     "label": "Paper",
     "url": "https://arxiv.org/abs/2211.11018"
    },
    {
     "label": "Project",
     "url": "https://ajayj.com/vectorfusion"
    }
   ],
   "year": 2023,
   "yearText": "2023",
   "venue": "CVPR 2023",
   "input": "文本提示；可选 SD 采样初始化；图元类型（闭合路径 / 方块 / 笔画）",
   "task": "以只在栅格图上训练的 Stable Diffusion 生成可导出 SVG 的矢量图。基线为\"SD 采样 → LIVE 自动矢量化\"，但采样图常难以用少量路径表达或与文本不符。方法：用 DiffVG 渲染路径，经透视与随机裁剪增强后由 SD 编码器得到 latent，提出 latent 空间的 Score Distillation（LSDS，t ∼ U(50, 950)，编码器 Jacobian 用 FP32），反传更新路径控制点与颜色；可从随机路径或 SD + LIVE 结果初始化（K = 4 次 CLIP 重排序）；以 LIVE 的自交正则约束路径，并周期性重置透明度或面积过小的路径。通过限定图元控制风格：图标（64 条闭合 Bézier 路径）、像素画（32×32 方块，只优化颜色，加 L2 防过饱和）、线稿（16 条固定宽度黑色笔画）。在 128 条文本上以 CLIP R-Precision / 相似度评估，优于 SD + LIVE，接近 SD 栅格上限；定性优于 CLIPDraw、ES-CLIP；像素画优于 SD 采样后以 L1 拟合 32×32 网格的结果。局限：计算开销大于 CLIP 方法；质量与偏差受限于 SD。",
   "value": "SD-πXL（#1）所用 latent score distillation 的直接来源；① 证明\"生成后再量化到网格\"（SD + L1 像素化）会模糊且难以辨认，直接在受约束表示上做 SDS 优化效果更好，支持第 2 步在拼豆网格上直接优化；② 以 CLIP 重排序初始化再 SDS 微调的两阶段流程，可用于第 1 步初始化；③ 通过限定图元（方块、调色）控制风格，对应拼豆的格点与调色板约束；④ CLIP R-Precision 评估可参考第 2 步的可识别性 gate。",
   "diff": "像素画颜色连续、无固定调色板（SD-πXL 以 Gumbel-softmax 补上）；无连通、熔合与制造约束；评估只用 CLIP 指标。",
   "stages": [
    "1",
    "2"
   ],
   "venueShort": "CVPR",
   "gist": "Latent SDS + 可微矢量渲染；SD-πXL 的方法来源，含 32×32 像素画",
   "cats": [
    "gen"
   ]
  },
  {
   "id": 68,
   "short": "GameTileNet",
   "tier": "B",
   "title": "GameTileNet: A Semantic Dataset for Low-Resolution Game Art in Procedural Content Generation",
   "authors": "Y.-C. Chen, A. Jhala；Yale University, North Carolina State University",
   "links": [
    {
     "label": "Paper",
     "url": "https://arxiv.org/abs/2507.02941"
    },
    {
     "label": "Data",
     "url": "https://github.com/RimiChen/2024-GameTileNet"
    }
   ],
   "year": 2025,
   "yearText": "2025",
   "venue": "AIIDE 2025，arXiv:2507.02941",
   "input": "32×32 俯视角像素画游戏素材（OpenGameArt.org，CC 授权）",
   "task": "为低分辨率（32×32）俯视角像素画游戏素材建立语义数据集，服务于叙事驱动的程序化内容生成。素材来自 OpenGameArt.org（CC0 / CC-BY / CC-BY-SA），67 个 tileset、15 组作者，2142 个标注对象 + 1898 个作者标注对象；标注含四级语义（具体名称、组标签、超类、affordance）、五类 affordance（地形、环境物、可交互物、物品、角色，改编自 VGDL）、完整 / 部分 / 纹理类型、8 方向连接性、边缘相邻性（200 对）。自动流程：区域生长分割 tileset（可用率 56.8%）；ResNet18 完整性分类（测试 92.2%）；alpha 透明度 + 边缘 SSIM（阈值约 0.6）判定连接（与人工比 F1 0.63、完全一致 43%）；CLIP ViT-B/32 + MLP 多标签 affordance 分类（micro / macro F1 0.92 / 0.86，可交互物仅 0.56）。识别实验：32×32 原图上 COCO 预训练 YOLO 无检出，放大（bicubic、Real-ESRGAN、SwinIR、SD）后有检出但与目标标签零匹配；BLIP 字幕与标签的语义匹配在超分后明显提升（Real-ESRGAN 最佳）。演示：LLM 生成故事 → 谓词 → 知识图谱 → 元胞自动机地形 + 规则放置，无定量评估。局限：领域词表不匹配、可交互物等歧义类别难、叙事模块未评估。",
   "value": "① 低分辨率像素画上通用视觉模型表现差的直接证据（YOLO 零匹配、需超分后 BLIP 才对齐），支持我们须先验证 CLIP 在拼豆分辨率下的可识别性 gate 是否可靠，并提示可在评估前做放大；② \"CLIP 嵌入 + 小 MLP\"在 32×32 上达到 F1 0.92，说明 CLIP 特征在此分辨率仍有判别力（但只在粗类别上）；③ 公开的 CC 授权 32×32 像素画数据可作为测试图集；④ 以边缘 SSIM 判断相邻格是否属于同一物体，可借鉴到连通性 / 同色区域判定。",
   "diff": "任务是数据集与语义标注，不生成像素画；\"连接性\"指游戏素材的拼接，与物理连通无关；无调色板与制造约束。",
   "stages": [
    "2"
   ],
   "venueShort": "AIIDE",
   "gist": "32×32 像素画语义数据集；低分辨率下 YOLO / BLIP / CLIP 识别能力",
   "cats": [
    "gen"
   ]
  }
 ],
 "summary": "现有工作可分为五类：限色或低分辨率图像生成、分辨率变换与视觉抽象（1、3、15–21），考虑可制造性约束的计算设计（2、4、6、8–13、24、26），制造过程建模与自动化（5、7、14、27–30），用于连通性检查、断裂与结构分析的算法（22、23、25），以及外观反推、制造反馈测量与模型校准（31–38）。另外补充了 2024–2026 年的像素化与限色生成相关工作，以及制造约束 dithering、拼豆与打印颜色预测等相邻工作（39–59）。其中，部分工作已处理离散媒介的连通性（2、4、8–10），但均通过几何构造或刚性连接实现；热过程建模（5）则针对连续材料；聚合物熔接与连接强度研究（27–30）针对 FDM 丝材的冷却过程，未涉及从上方加热的离散颗粒阵列及其外观。目前尚无工作对热熔合如何改变离散布局的外观与连通性进行建模，并据此优化设计。"
};
