---
tags: [마인드맵, 스토리]
description: AI 스토리 지도 — 한 흐름으로 읽는 분야 전체 (최근 기출 135~140회·2026 모의·판서 ★·화두 기준, 2026-11-29)
---
# 스토리 지도 — AI
> **"데이터 한 덩어리가 '믿고 일을 맡길 수 있는 AI'가 되기까지, 단계마다 무엇이 막히고 무엇으로 푸나"**

## 한 문장
무엇을 바꿀지 정하고(1) → 믿을 만한 데이터를 모아(2) → 규칙을 배우게 하고(3) → 층을 깊게 쌓아(4) → 트랜스포머로 거대 생성형 모델을 만든 뒤(5) → 우리 업무에 맞추고(6) → 싸고 빠르게 돌려(7) → 일을 맡기고(8) → 현실의 몸을 준다(9). 능력이 커질수록 시험·운영으로 증명하고(10) → 공격을 막고(11) → 법·표준으로 책임을 나눈다(12). 12의 규칙은 다시 1의 조건이 된다.

## 이야기 줄기
| # | 장면 | 질문 | 키워드 | 다음으로 넘어가는 이유 |
|---|---|---|---|---|
| 1 | 무엇을 바꿀까 (요구사항) | AI로 업무의 무엇을 바꾸나 | AX(136)·AI 디지털교과서(135) · ANI↔AGI(135) · LLM 도입 고려사항(135) · 공공부문 AI 도입·활용 가이드라인(137은 초거대 2.0 → 최신 2026.5판, 범정부 AI 공통기반) · AIaaS(137컴) · ISO/IEC 5338 AI 개발 프로세스(판서 예상) · 소버린 AI [화두] | 할 일을 정해도 AI는 데이터만큼만 똑똑하다 → 재료부터 |
| 2 | 가르칠 재료 (데이터) | 무엇으로 가르치고, 그 데이터를 믿을 수 있나 | 편향(Biased) · ★★★ 학습용 데이터 품질관리 v4.0(140·139: 특성·생애주기·품질지표) · 생성형 AI 데이터 품질관리 v2.5 · 멀티모달 데이터 품질검증 TTAK.KO-10.1558(140컴·135컴) · 어노테이션(AI Ready Data) · 데이터 관측가능성(138) | 좋은 데이터가 모였으니 그 안의 규칙을 찾아낼 방법이 필요 → 학습 |
| 3 | 규칙 찾기 (기계학습) | 기계는 데이터에서 어떻게 규칙을 찾나 | 지도·비지도·강화학습 · KNN·SVM · K-means·실루엣 계수(135)·DBSCAN · PCA·차원의 저주(135컴) · Q-Learning·MCTS(135컴) · 유전 알고리즘(137) · 연합학습 | 사람이 특징을 골라 줘야 하고 이미지·언어처럼 복잡한 것에 약하다 → 층을 깊게 |
| 4 | 깊게 쌓기 (딥러닝) | 층을 깊게 쌓으면 어떻게 학습시키고 무엇이 망가지나 | 활성화함수·순전파/역전파 · 경사하강법·손실함수·SGD · 기울기 소실→LSTM·GRU(시계열 딥러닝, 139 VPP) · CNN·RNN·ANN↔SNN · 과적합·과소적합(139)·Drop-out · 하이퍼파라미터·베이지안 최적화 · GNN(137) | RNN은 긴 문장을 한 단어씩 읽어 느리고 앞을 잊는다 → 한꺼번에 보는 구조 |
| 5 | 한꺼번에 보기 (트랜스포머·생성형) | 긴 문장을 한 번에 이해하고 새로 만들어 내려면 | Word Embedding·TF-IDF · Self-Attention(138컴) · 트랜스포머·★MoE(137)·Mamba · VAE(135)·GAN · 파운데이션 모델→LLM · 멀티모달 LLM(135)·VLM · Affective AI(140컴) | 거대 모델은 우리 회사 사정을 모르고 그럴듯한 거짓(환각)을 말한다 → 맞추기 |
| 6 | 우리 것으로 맞추기 | 범용 LLM이 우리 업무를 알고 바르게 답하게 하려면 | 프롬프트 엔지니어링(135)·CoT · RAG: Advanced·Modular(139)·RAG↔Fine-tuning(137컴) · VectorRAG↔ReasoningRAG·GraphRAG [화두] · ★★ Vector DB · 파인튜닝·PEFT · RLHF·RAFT(139) · Text2SQL(137) · 환각 | 맞춘 모델은 너무 크고 느리고 비싸다 → 줄이고 받치기 |
| 7 | 싸고 빠르게 (경량·인프라) | 큰 모델을 어디서, 얼마에, 얼마나 빨리 돌리나 | ★★ 지식증류·sLLM(137컴) · 양자화·TurboQuant(139) · KV Cache·Paged Attention(140컴)·TTFT↔TPOT(138컴) · 클라우드↔온디바이스 AI(137컴) · GPU·TPU·NPU·HBM·PIM [화두 NPU·PIM] · AI 슈퍼컴퓨팅 플랫폼·추론 벤치마크·전력효율(140·140컴) · ★★ 양자 ML(139·137컴) | 싸고 빨라지니 대답만 하던 AI에게 일을 통째로 맡긴다 → 에이전트 |
| 8 | 일을 맡기기 (에이전트) | 대답하던 AI가 스스로 계획하고 도구를 쓰게 하려면 | 에이전틱 AI(136) · MCP(136)→A2A [화두] · MAS(139) · 하네스 엔지니어링(140)→컨텍스트·그래프 엔지니어링 [화두] · 바이브 코딩·AI 코딩 에이전트 하네스 [화두] · τ-bench · AI 에이전트 신원 [화두] | 화면 안 일을 넘어 현실에서 움직이게 하고 싶다 → 몸 |
| 9 | 몸을 주기 (Physical AI) | 화면 밖 현실에서 보고 판단하고 움직이려면 | Physical AI↔생성형 AI(140) · Physical AI↔산업용 로봇·SW AI(140컴) · 월드 모델·WFM [화두] · 폐루프 AI · ISO/PAS 8800 AI 안전(138컴) | 스스로 움직이는 AI는 정답표가 없어 시험이 어렵고 배포 뒤에도 성능이 변한다 → 시험·운영 |
| 10 | 믿고 내보내기 (Test·운영) | 정답이 없는 AI를 어떻게 시험하고, 배포 뒤 어떻게 유지하나 | 혼동행렬·정밀도·재현율·F1(136) · PR↔ROC·AUC(135) · Metamorphic Test·Test Oracle(140·135) · 뉴런 커버리지·안전 변경 최대화(135) · XAI · 벤치마크·BLEU · MLOps↔DevOps(138컴)·LLMOps | 잘 돌아가도 누군가 속이고 훔치고 악용한다 → 막기 |
| 11 | 막기 (리스크·보안) | AI가 공격받거나 악용되면 무엇으로 막나 | AI 리스크(139) · ★ 프롬프트 인젝션·OWASP LLM Top 10 2026판 [화두] · OWASP Agentic Top 10 [화두] · 적대적 공격·Defence GAN · 딥페이크(135) · 가드레일 · AI 레드티밍 [화두] · AI BOM·AgBOM [화두] | 기술로 막아도 사고가 나면 누가 책임지나 → 규칙 |
| 12 | 규칙 정하기 (법·표준·인증) | 누가 무엇을 책임지고, 어떻게 믿게 하나 | ★★★ AI 기본법(138)→고영향 AI(140)·사업자 책무 [화두] · 투명성 확보 가이드라인(워터마크) · 생성형 AI 이용자 보호(138) · 윤리기준(136)·AI 거버넌스(137) · NIST AI RMF(138)·ISO/IEC 23894·42001 · CAT 2.0(137) · 범용 AI 위험관리 FW(136)·3D 위험 매트릭스 | 법은 다시 1의 '무엇을 만들까'를 묶는 조건(EEF)이 된다 → 처음으로 |

- ★ = 판서 별표(개수 그대로) · (숫자) = 최근 기출 회차, 숫자만 = 정관 · '컴' = 컴퓨터시스템응용 · [화두] = 기출 전 신기술·사회적 화두 (`예상_141회_신기술후보`·`분석_최신개념레퍼런스`)

## 백지에 그리는 순서
1. **맨 위 가로 화살표 7칸** — 판서 큰 줄기 그대로: 요구 → Data → 모델·학습 → 구현 → Test → 배포 → 운영. 화살표 위에 ISO/IEC 5338, 왼쪽 끝에 AX·소버린 AI
2. **"Data" 칸 아래 왼쪽**: 편향 → 학습용 데이터 품질관리 v4.0 상자 (생애주기 · 품질지표 8개 "준완유기기통의구"), 옆에 멀티모달 품질검증·데이터 관측가능성
3. **"모델·학습" 칸 아래 가운데에 4층 계단**: 기계학습(지도·비지도·강화) → 딥러닝(역전파·기울기 소실·과적합) → 트랜스포머(Self-Attention·MoE) → LLM·멀티모달. 계단 사이에 "왜 다음 층?" 한 단어씩 (특징 → 순서 → 규모)
4. **LLM 오른쪽에 세 갈래**: 프롬프트 / RAG(+Vector DB) / 파인튜닝(RLHF·RAFT). 그 아래 경량화 상자(지식증류·sLLM·TurboQuant·KV Cache), 맨 아래 받침대에 HW(GPU·NPU·HBM·PIM·온디바이스)와 양자 ML
5. **오른쪽 위로 뻗는 가지**: 에이전트 — MCP는 세로선(에이전트↔도구), A2A는 가로선(에이전트↔에이전트), MAS, 하네스 → 가지 끝에 로봇 = Physical AI·월드 모델
6. **"Test·배포·운영" 칸 아래 오른쪽**: 혼동행렬 2×2 + 정밀도·재현율·F1 식, PR·ROC 곡선 두 개, Metamorphic(입력을 바꿔도 관계가 유지되나), MLOps 순환 고리
7. **맨 아래 전체를 받치는 두 줄 띠**: 위 = 보안(리스크·인젝션·딥페이크·가드레일·레드티밍·OWASP, 판서처럼 빨간 세로줄로 전 단계 관통) / 아래 = 법·표준(AI 기본법 → 고영향 AI → 투명성 · 윤리 · RMF·23894·42001 · CAT 2.0). 아래 띠에서 맨 위 "요구" 칸으로 되돌아가는 화살표(EEF)
8. 마지막에 **별표**: AI 기본법 ★★★ · 데이터 품질관리 ★★★ · 지식증류 ★★ · Vector DB ★★ · 양자 ML ★★ · MoE ★ · Injection ★

## 꼭 나올 것 (근거)
| 토픽 | 근거 |
|---|---|
| AI 기본법 · 고영향 AI | 138-4 · 140-3 기출 · 판서 ★★★ · 2026 모의 4회(시행령·투명성 2·영향평가) |
| 학습용 데이터 품질관리 (v4.0) | 140-2 · 139-3 기출 · 판서 ★★★ |
| 멀티모달 데이터 품질검증 (TTAK.KO-10.1558) | 140-4 · 135-2 컴시응 기출 |
| RAG (Advanced·Modular → Vector·Reasoning·Graph) | 139-1 기출 · 137-1 · 135-1 컴시응 기출 · 2026 모의 4회 · [화두] GraphRAG |
| 파인튜닝 · RLHF · RAFT | 139-2 기출 · 2026 모의 RLHF 2회 · 판서 RAFT 박스 |
| 트랜스포머 · MoE · Self-Attention | 137-1 · 138-1 컴시응 기출 · 2026 모의 Self-Attention 2회 · 판서 ★ MoE |
| 지식증류 · sLLM | 137-2 컴시응 기출 · 판서 ★★ · 2026 모의 1회 |
| TurboQuant · KV Cache · Paged Attention · TTFT/TPOT | 139-2 기출 · 140-1 · 138-1 컴시응 기출 · 2026 모의 2회 |
| 양자 머신러닝 | 139-1 기출 · 137-4 컴시응 기출 · 2026 모의 2회 · 판서 ★★ |
| 에이전틱 AI · MAS | 136-1 · 139-3 기출 · 2026 모의 에이전트 언급 다수 |
| MCP → A2A | 136-1 기출 · 2026 모의 A2A 5문항(전 분야 검색) · [화두] |
| 프롬프트 → 하네스 → 컨텍스트 엔지니어링 | 135-3 · 140-1 기출 · 2026 모의 하네스 1회 · [화두] |
| Physical AI · 월드 모델 | 140-1 기출 · 140-2 컴시응 기출 · 2026 모의 2회(월드 모델·WFM) · [화두] 가트너 2027 |
| AI SW 테스트 (Metamorphic · 뉴런 커버리지) | 140-3 · 135-4 기출 |
| 혼동행렬 · F1 · PR/ROC | 136-3 · 135-1 기출 · 판서 지표 5개(빨간) |
| AI 리스크 · 가드레일 · 레드티밍 | 139-2 기출 · 2026 모의 가드레일 2회 · 레드티밍 2회 · [화두] 과기정통부 레드티밍 가이드 2026.7 |
| NIST AI RMF · ISO/IEC 23894 | 138-1 기출 · 2026 모의 23894 3회 |
| Affective AI · 멀티모달 LLM · VLM | 140-1 컴시응 · 135-1 기출 · 2026 모의 Affective 2회 · VLM 2회 |
| 윤리기준 · AI 거버넌스 · CAT | 136-4 · 137-1 기출 · 판서 CAT 2.0 박스 |
| OWASP LLM · Agentic Top 10 (인젝션) | 판서 ★ Injection · [화두] LLM 2026판(2026.8) · Agentic(2025.12) |

## 파이널 테스트·주간 모의에서 되살린 것 (2026-11-29, 위 표에서 빠졌더라도 준비)

| 토픽 | 근거 |
|---|---|
| RAG, RIG, MCP, MoE | 149기 6주차 빨간색 · 파이널 131기 2교시 (RIG 는 원어 표기가 자료마다 달라 약어 표에서는 뺌) |
| 혼동행렬·정밀도·재현율·F1 | 파이널 131·132·142기 |
| 회귀 분석 모델 · Physical AI | 파이널 142기 |

## 뺀 키워드 (오래됨)
| 토픽 | 마지막 출제 |
|---|---|
| 귀납적 사고와 기계학습 | 128회 |
| 얼굴정보처리 기술 | 126회 |
| 의사결정나무 | 126회 |
| 메타휴리스틱스 | 126회 (유전 알고리즘 137로 대신) |
| 결측값 처리기법 | 126회 (2026 모의는 데이터베이스 분야) |
| Bagging · Boosting | 126회 (2026 모의는 스태킹 앙상블 1회뿐) |
| AI 개인정보보호 자율점검표 | 125회 → 최신판: 개인정보위 공공 AX 프라이버시 보호 안내서(2026.7, 모의 1회) |
| 능동 학습 (Active Learning) | 123회 |
| EfficientNet · EfficientDet | 123회 |
| 텐서플로 (TensorFlow) | 122회 |
| 술어 논리 (Predicate Logic) | 122회 |
| 인공지능 데이터의 평가 | 122회 → 학습용 데이터 품질관리 v4.0으로 흡수 |
| 머신러닝 파이프라인 | 121회 → MLOps·ISO/IEC 5338로 대신 |
| 회귀 분석 | 120회 (2026 모의는 통계 분야) |

## 약어 풀이
| 약어 | 원어 | 뜻 |
|---|---|---|
| AI | Artificial Intelligence | 인공지능 |
| AX | AI Transformation | AI 전환 |
| ANI · AGI | Artificial Narrow / General Intelligence | 좁은(특정 업무) AI · 범용 AI |
| LLM · sLLM | Large Language Model · small LLM | 대규모 언어모델 · 소형 LLM |
| AIaaS | AI as a Service | 서비스형 AI |
| ISO/IEC · PAS | International Organization for Standardization / International Electrotechnical Commission · Publicly Available Specification | 국제표준화기구 / 국제전기기술위원회 · 공개 사양 (정식 표준 전 단계) |
| TTA | Telecommunications Technology Association | 한국정보통신기술협회 (TTAK.KO 단체표준 발행) |
| KNN · SVM | k-Nearest Neighbors · Support Vector Machine | k-최근접 이웃 · 서포트 벡터 머신 |
| PCA · DBSCAN | Principal Component Analysis · Density-Based Spatial Clustering of Applications with Noise | 주성분 분석 · 밀도 기반 군집화 |
| MCTS | Monte Carlo Tree Search | 몬테카를로 트리 탐색 |
| SGD | Stochastic Gradient Descent | 확률적 경사하강법 |
| LSTM · GRU | Long Short-Term Memory · Gated Recurrent Unit | 장단기 기억 신경망 · 게이트 순환 유닛 |
| CNN · RNN · GNN | Convolutional / Recurrent / Graph Neural Network | 합성곱 · 순환 · 그래프 신경망 |
| ANN · SNN | Artificial / Spiking Neural Network | 인공 신경망 · 스파이킹 신경망 |
| VPP | Virtual Power Plant | 가상발전소 |
| TF-IDF | Term Frequency–Inverse Document Frequency | 단어 빈도-역문서 빈도 |
| MoE | Mixture of Experts | 전문가 혼합 (일부 전문가만 켜는 희소 구조) |
| VAE · GAN | Variational AutoEncoder · Generative Adversarial Network | 변분 오토인코더 · 생성적 적대 신경망 |
| VLM | Vision-Language Model | 시각-언어 모델 |
| CoT | Chain-of-Thought | 사고의 사슬 (단계별 추론 유도) |
| RAG · GraphRAG | Retrieval-Augmented Generation · Graph-based RAG | 검색 증강 생성 · 지식 그래프 기반 RAG |
| DB · SQL | Database · Structured Query Language | 데이터베이스 · 질의 언어 |
| PEFT | Parameter-Efficient Fine-Tuning | 일부 파라미터만 고치는 효율적 미세조정 |
| RLHF | Reinforcement Learning from Human Feedback | 사람 피드백 기반 강화학습 |
| RAFT | Retrieval-Augmented Fine-Tuning | 검색 증강 미세조정 |
| KV | Key-Value | 키-값 (어텐션 계산 결과 저장) |
| TTFT · TPOT | Time To First Token · Time Per Output Token | 첫 토큰까지 시간 · 출력 토큰당 시간 |
| GPU · TPU · NPU | Graphics / Tensor / Neural Processing Unit | 그래픽 · 텐서 · 신경망 처리 장치 |
| HBM | High Bandwidth Memory | 고대역폭 메모리 |
| PIM | Processing-In-Memory | 메모리 내 연산 |
| ML · QML | Machine Learning · Quantum Machine Learning | 기계학습 · 양자 기계학습 |
| MCP | Model Context Protocol | 모델 컨텍스트 프로토콜 (에이전트↔도구) |
| A2A | Agent-to-Agent Protocol | 에이전트 간 통신 프로토콜 |
| MAS | Multi-Agent System | 다중 에이전트 시스템 |
| τ-bench | Tool-Agent-User Interaction Benchmark | 도구·에이전트·사용자 상호작용 벤치마크 |
| WFM | World Foundation Model | 월드 파운데이션 모델 |
| SW · HW · FW | Software · Hardware · Framework | 소프트웨어 · 하드웨어 · 프레임워크 |
| PR · ROC · AUC | Precision-Recall · Receiver Operating Characteristic · Area Under the Curve | 정밀도-재현율 곡선 · 수신자 조작 특성 곡선 · 곡선 아래 면적 |
| XAI | eXplainable AI | 설명 가능한 AI |
| BLEU | Bilingual Evaluation Understudy | 기계번역·생성 문장 평가 지표 |
| MLOps · DevOps · LLMOps | Machine Learning / Development / LLM + Operations | ML · 개발 · LLM 운영 자동화 |
| OWASP | Open Worldwide Application Security Project | 웹·AI 보안 위협 Top 10 발표 단체 |
| BOM · AgBOM | Bill of Materials · Agent BOM | 자재명세서 · 에이전트 자재명세서 |
| NIST · RMF | National Institute of Standards and Technology · Risk Management Framework | 미국 국립표준기술연구소 · 위험관리 프레임워크 |
| CAT | Certification of AI Trustworthiness | AI 신뢰성 검인증 제도 |
| EEF | Enterprise Environmental Factors | 기업환경요인 (법·시장 등 외부 조건) |
