# PTS 继承与《离开太阳系》的科学写作适配

2026-12-11。上游 `mcbbugu/explorability-of-existence`：PTS 0.5.4 / CCP 2.0；本轮查询最新提交返回 `b6e98eaf7ae315ce1276d3a438a2e2a8ed6cf635`，并在该固定版本核对 README、RESUME 的 blob 与 main 读取一致。上游是研究原型，不复制其哲学结论、正文任务、博客授权、篇幅触发值或自动运行设置。不修改上游。

## 继承契约（固定版本入口）

- [PTS 总规范](https://github.com/mcbbugu/explorability-of-existence/blob/b6e98eaf7ae315ce1276d3a438a2e2a8ed6cf635/thought-system/README.md)（c25839e21cef735559c61600194c8cca79352361）；[RESUME 中的作者最新原则](https://github.com/mcbbugu/explorability-of-existence/blob/b6e98eaf7ae315ce1276d3a438a2e2a8ed6cf635/thought-system/RESUME.md)（c1d5ac55b994e06972a69a1270d5bfa23d1e5d38）。
- [CCP 2.0，特别是 §3.1](https://github.com/mcbbugu/explorability-of-existence/blob/b6e98eaf7ae315ce1276d3a438a2e2a8ed6cf635/thought-system/context-continuity.md)；[RMW](https://github.com/mcbbugu/explorability-of-existence/blob/b6e98eaf7ae315ce1276d3a438a2e2a8ed6cf635/thought-system/recursive-multiscale-writing.md)；[五级函数](https://github.com/mcbbugu/explorability-of-existence/blob/b6e98eaf7ae315ce1276d3a438a2e2a8ed6cf635/thought-system/structure-functions.md)。
- [KA/ODC](https://github.com/mcbbugu/explorability-of-existence/blob/b6e98eaf7ae315ce1276d3a438a2e2a8ed6cf635/thought-system/domain-coverage.md)；[RCRM/CRA](https://github.com/mcbbugu/explorability-of-existence/blob/b6e98eaf7ae315ce1276d3a438a2e2a8ed6cf635/thought-system/reader-cognitive-resource-management.md)；[RER/ERR](https://github.com/mcbbugu/explorability-of-existence/blob/b6e98eaf7ae315ce1276d3a438a2e2a8ed6cf635/thought-system/reading-experience-review.md)。
- [AR](https://github.com/mcbbugu/explorability-of-existence/blob/b6e98eaf7ae315ce1276d3a438a2e2a8ed6cf635/thought-system/architecture-review.md)；[PER 候选运行规范](https://github.com/mcbbugu/explorability-of-existence/blob/b6e98eaf7ae315ce1276d3a438a2e2a8ed6cf635/thought-system/reviews/persistent-evolution-runtime-01.md)；[独立 CYM](https://github.com/mcbbugu/cognitive-yield-monitor)。

本轮读取总规范、RESUME、上述主要契约；长工具结果出现一次截断，随后定向补读 ODC、RCRM/CRA、AR 和 RER 的相关入口、标题/关键段。本轮不宣称完成所有规范、方法文献与上游实验的逐行审计。后续涉及具体条款时定向恢复原文；每次启动查询上游实际 main 并固定版本，不从旧摘要猜测变更。

## 最小科学适配（复用 KA、RMW、既有交付前审查）

- 每项重要主张标明证据类型与出处：O 已观测/验证/实现；T 明示假设下的理论或计算；H 未解决关键问题的技术设想/科学假说；F 明示设定的思想实验或科幻想象。类型不等于真值排序，观测也有不确定度；Oort 云的分布模型不列为直接观测。另以“工作规定/本书推论”标识定义及逻辑综合，不把它们伪装成观测结果。
- 计算保留单位、输入、模型、数量级、适用范围、误差及可重复方法；对于方案另核能量、物质、维护、环境、制动等约束。不能将一个运动学算例当成完成任务的工程证明。初始计算见 `calculations/`，不启动完整轨道模拟以免夸大精度。
- ODC 三方向：直接证据、异质入口发现、表达帮助。学科不设配额；高影响缺口在进入依赖推论前补查或限定。先科学事实再推论，不为概念造词。检索优先原刊、NASA/ESA/JPL、专业研究机构；明确摘要、全文及未取得原文之别。
- RMW：ParagraphFn 与 SectionFn 每批实际执行；章、部、全书由自然边界及重大依赖变更触发。本书只因核心问题、反例、证据链、阅读价值及作者确认达到自然完成而结束；不设预定篇幅、章节或必然乐观终点。正式正文是经局部审查的工作书稿，不等于已发表或已验证全书。
- RCRM：先提供可连续阅读正文，尺度比较承担理解职责，认知恢复锚点仅在依赖切换/实际重入需求时按需设置，保持可选且可回原文。当前首单元可自足，CRA 暂不另造；后续探索非传统电子书知识界面不阻断主线。无读者测试不得宣称测得效果。
- AR：最小适配，使用现有文献/计算档案及审查，不增新层；未来只有真实瓶颈及高必要性才提出改进，不擅改上游。PER 依实际权限逐单元复验，不声称自动执行器已部署，不新增定时任务。CCP §3.1：高风险操作前及有效单元远端复验后实际决策 continue/narrow/handoff；5/3仅复核提示；未知容量不捏造。远端不可写则标为 blocked、先保全可见候选或本地检查点，不启动下一重型步骤，不冒充远端接受。

作者授权：独立仓库默认 main 持久化、未有则在权限允许时建私有仓库；无博客发布、无其他著作改动；任何历史书稿重排/大规模改写、公开或部署不擅自进行。

## 2026-12-11 · 上游CYM整体边际判定恢复

本轮固定上游 e5296e83513527184d71d66c50f1290ef625fa26，实际比对与上次 b6e98eaf7ae315ce1276d3a438a2e2a8ed6cf635 的差异并补读新增[总规范CYM条款](https://github.com/mcbbugu/explorability-of-existence/blob/e5296e83513527184d71d66c50f1290ef625fa26/thought-system/README.md)和[实际专项审查](https://github.com/mcbbugu/explorability-of-existence/blob/e5296e83513527184d71d66c50f1290ef625fa26/thought-system/reviews/2026-12-11-cym-marginal-progress-audit.md)。保留五级函数、CCP和原有约束；新增执行重点：区分(a)表达/保存/整合/复验，(b)研究机会，(c)有根据的认识变化；从全书核心问题和现有状态判断下一有效单元，不把局部正确性、例证数量、引用或跨域数当成核心增量。只保留不可替代的证据、限定、反例和理解职责；同构应用优先回指或归档，实际改任务而非增加审批、指标或日志。首例见[U002审查](reviews/LS-U002-review.md)。上游规范为实践协议，非软件自动执行证明；无需复制上游哲学正文或改变其他项目。

2026-12-11 · LS-U003实际恢复上游 68f7b90733461bd09cf99a276a9ec143d9660d6b，与e5296e8的比较仅有上游书稿/审查与恢复记录更新，CYM/五级函数/CCP规范未变。继承前述约束，不作新的架构升级。具体见[审查](reviews/LS-U003-review.md)。

2026-12-11 · 上游 aa260b6513e6f6116f064b2048ecc8bb9b20851e 新增[中文语义资源与母语校准](https://github.com/mcbbugu/explorability-of-existence/blob/aa260b6513e6f6116f064b2048ecc8bb9b20851e/thought-system/README.md)及[五级函数](https://github.com/mcbbugu/explorability-of-existence/blob/aa260b6513e6f6116f064b2048ecc8bb9b20851e/thought-system/structure-functions.md)相应职责，继承AR有界试行：思想形成即使用自然中文，词语/熟语如常选用，必要时核其语义与证据，不强制用典、造词、成语配额；结合既有逻辑/CYM/RCRM/RER，不增模块。对本书科学证据与公式保真为硬约束；未宣称实测母语收益。见[U004审查](reviews/LS-U004-review.md)。


## 科学图解与交互阅读的持久化（2026-12-11，作者授权）

已回补U001–U004，[媒体索引](../media/README.md)及[实际审查](reviews/LS-MEDIA-001-review.md)。上游固定 759e25e54c0bbe9f71e8f306d41405273c812a7c；不增层、不修改上游。以后每批正文的真实有效图解、交互、动画（如果有）及科学图像默认与正文同批保存。每项保留稳定ID、原文锚点、证据、模型/输入/假设、默认静态图、源码/复算、版权/署名、无法使用交互时的充分阅读路径。无认识职责不强制生成；图片不可归档时标真实状态。复用ParagraphFn/SectionFn/RCRM/CYM及AR/PER/CCP；不宣称阅读效果或浏览器已实测，无独立网页部署或博客发布授权。当前媒介单元仅表达与持久化，不计科学增量；下一科学任务仍Q007。


2026-12-11 · 上游 835aa58bb0e41c2971328c55050da46ea3bc799b 新增[RCRM/CER](https://github.com/mcbbugu/explorability-of-existence/blob/835aa58bb0e41c2971328c55050da46ea3bc799b/thought-system/reader-cognitive-resource-management.md)套话语境复核，继承至本书：对当前交付正文实际定位和重构无职责否定表达，保留关键非蕴涵、反例及证据限定，不设禁词或词频配额。见[U005审查](reviews/LS-U005-review.md)。不修改上游。


2026-12-11 · 上游 679bedf5fe40d729585398990b3e2df68fa91573 新增[MTR多模态思想表达](https://github.com/mcbbugu/explorability-of-existence/blob/679bedf5fe40d729585398990b3e2df68fa91573/thought-system/reader-cognitive-resource-management.md)及[五级函数契约](https://github.com/mcbbugu/explorability-of-existence/blob/679bedf5fe40d729585398990b3e2df68fa91573/thought-system/structure-functions.md)。与本书LS-MEDIA-001既有持久化契约相容，合并执行：按真实理解困难选最小充分媒介，靠近原文锚点，实际核模型条件/边界与语义，重要信息不只靠颜色，可跳过、重置、静态替代；源码与证据相对路径持久化，不默认联网、记录读者或部署。无读者实测不得宣称收益，按实际成本可撤回，不新增架构层。见[U006审查](reviews/LS-U006-review.md)。不修改上游。

2026-12-11 · LS-U007实际恢复上游 c0195e3b2de4b75c27fb0f90c38e7e3dc33a6f0b，与679bedf比较仅有上游书稿、审查和恢复记录变更，未发现架构规范更新。继续执行已有MTR/CER与CYM、RMW、CCP，见[审查](reviews/LS-U007-review.md)。

2026-12-11 · LS-U008实际恢复上游 a1184ee4f6f1812c663f0015754e445e18572be2，与c0195e3比较的3次提交只涉及上游候选、审查及恢复记录，未见架构规范更新。继续执行MTR/CER、CYM、RMW、CCP，见[审查](reviews/LS-U008-review.md)。

2026-12-11 · LS-U009实际恢复上游 0d695e38331655deb899611f0510e62c82ef3af2，与a1184ee比较的3次提交只涉及上游书稿/补丁、审查、涌现大纲及恢复记录，未见架构规范更新。继续执行MTR/CER、CYM、RMW、CCP，见[审查](reviews/LS-U009-review.md)。

2026-12-11 · LS-U010实际恢复上游 9f8a1dc219411db09d93dca8f7ce2e25d0bd467f，与0d695e3比较的2次提交仅涉及上游重构书稿、审查及恢复记录，未见架构规范变更。继续MTR/CER、CYM、RMW、CCP，见[审查](reviews/LS-U010-review.md)。

2026-12-11 · LS-U011实际恢复上游 b21250ea903bacfcc8ce9d8b2d8e27d278a29ab9，与9f8a1dc比较的1次提交仅涉及上游候选阅读稿、重构补丁、审查及恢复记录，未见架构规范变更。核CCP §3.1及MTR五级函数契约，见[审查](reviews/LS-U011-review.md)。

2026-12-11 · LS-U012恢复上游 2f643c5f722a598bffff451051bb0ec31ad8f906，与b21250e比较的1次提交仅涉及候选阅读稿、内容/导航补丁、恢复及审查记录，未见架构规范变化。继续执行现行PTS/CCP及MTR、CER、CYM；见[审查](reviews/LS-U012-review.md)。

2026-12-11 · LS-U013恢复上游 a6b3dbc4381f6c044b68007e5f1048a35b389430，与2f643c5比较的1次提交未见架构规范变更。实际回读CCP §3.1，继承现行PTS/CER/MTR/CYM；见[审查](reviews/LS-U013-review.md)。

2026-12-11 · LS-U014恢复上游 7eb947692627602af3cba90d50a54a0350b6e118，较a6b3dbc新增RCC阅读认知复利有界试行，实际回读RCRM、五级函数、CCP §3.1；将U013固定生物量限制及U010恢复对照用于跨代遗传状态的新论证，不增加审查层，不宣称读者收益已测。见[审查](reviews/LS-U014-review.md)。

2026-12-11 · LS-U015恢复上游 82b6f59548ce50f84ed857dd74945d9b0591655c，新增父问题与分支返回的运行语义。Q017明确为跨代载人路线必要支撑；人口历程/照护条件已获，真实生殖缺口保留，停止人口学惯性展开，回到U011工业恢复所需跨代能力。达到能力重建的有界条件后返回路线比较与系统综合，不泛化社会科学或新增架构层。见[审查](reviews/LS-U015-review.md)。

2026-12-11 · LS-U016恢复上游 82b6f59548ce50f84ed857dd74945d9b0591655c，与上次identical。依父问题返回条款，Q018已经取得能力覆盖、再取得与验证的有界条件，结束本轮跨代知识分支；Q019返回任务路线与全书已有必要条件组合，不泛化教育或AI哲学。见[审查](reviews/LS-U016-review.md)。

2026-12-11 · LS-Q019-01固定上游 3f400f157d576dcd80f26a6c1f48c96124e2c8ae，与82b6f59比较两次提交仅上游书稿独立审查相关记录，无架构条款改变。按父问题返回及RMW/CYM执行跨单元有界组合审查，三个论证簇为审查范围，不冻结章节或出版；见[实际审查](reviews/LS-Q019-01-composition-review.md)。

2026-12-11 · LS-U018固定上游 3f400f157d576dcd80f26a6c1f48c96124e2c8ae（identical）。父问题返回：Q020获取先遣信息职责、决定时限及后续行动条件，结束行星观测支撑分支；下一Q019-02返回明确有限任务的共同可行域，不延展百科或预设路线。[审查](reviews/LS-U018-review.md)。

2026-12-11 · LS-Q019-04恢复上游 1fd4ae6a30ddab0a941328d84b763ad66a72fe40，与3f400f1比较仅上游BookFn文献证据审查及恢复记录变更，无PTS机制更新。按CCP §3.1及现有五级函数执行有界组合审查与核心问题校准；不增架构或修改上游。[审查](reviews/LS-Q019-04-composition-review.md)。
