# 개념 정리 (대화 Q&A)

## EA / ITA
- EA(Enterprise Architecture): 업무·데이터·애플리케이션·기술을 한 체계로 정의한 전사 청사진. As-Is → To-Be와 이행계획 관리. 프레임워크: Zachman, TOGAF, FEAF
- ITA: 한국 공공부문 법적 명칭. 2005년 ITA법으로 도입, 2010년 전자정부법에 통합. "ITA = 법적 명칭, EA = 일반 명칭"
- 구성 영역: BA(Business, 업무) → DA(Data) → AA(Application) → TA(Technical) / SA(Security)는 횡단

## ISP / ISMP
| 구분 | ISP | ISMP |
|---|---|---|
| 한글명 | 정보화전략계획 | 정보시스템 마스터플랜 |
| 목적 | 경영전략 연계, 중장기 방향·과제 도출 | 특정 사업 요구사항 상세화 |
| 범위 | 전사·기관 | 개별 사업 |
| 관점 | What, Why | How |
| 산출물 | 비전, 목표모델, 이행과제, 로드맵 | RFP 수준 상세 요구사항 |
- ISP 기원: IBM BSP(1970년대) → 정보공학(IE, James Martin, 1980년대 초) 첫 단계로 정립
- ISP 절차 암기: 환현정목통(엑셀) = 환경분석 → 현황분석 → 정보화전략 → 목표모델 → 통합이행계획 (수험가 변형: 환현비목통)
- 흐름: EA/ITA → ISP → ISMP → 구축(SI) → 운영(SM)
- "ISP 9.0": NIA 「ISP·ISMP 수립 공통가이드」 개정판(판수). 공식 원문은 미확인 → NIA 홈페이지 자료실에서 확인 (판서에는 9.0을 8로 고친 표기)

## NIA와의 관계
NIA(한국지능정보사회진흥원) = 공공 정보화 가이드 발간 기관 → ISP·ISMP 수립 공통가이드 발간·개정. 범정부 정보화 사업에 전문기관으로 참여

## 분리발주 vs 분할발주
| 구분 | 분리발주 | 분할발주 |
|---|---|---|
| 기준 | 품목: SI 용역과 상용SW 분리 | 단계: 분석·설계와 구현 분리 |
| 목적 | SW 제값 받기, 하도급 단가 방지 | 요구사항 명확화, 과업변경 감소 |
| 현재 명칭 | 상용SW 직접구매 | 분할발주 |
| 연관 | GS인증, CC인증, 제3자 단가계약 | ISMP, FP 산정 |
- 분할계약(수의계약 한도 회피용 쪼개기)은 금지 행위로 별개 개념

## GS인증
SW 진흥법 제20조 근거 SW 품질인증(1·2등급). ISO/IEC 25023·25041·25051 기반. 혜택: 직접구매 대상, 우선구매, 제3자 단가계약, 우수조달. 보안 제품은 CC인증
흐름: GS인증 → 직접구매 대상 → SI와 분리해 제값 지급 → SW 생태계 육성

## FP(기능점수)
- SW 규모 측정 단위. 1979 IBM Allan Albrecht, IFPUG 표준(ISO/IEC 20926)
- 5요소: ILF, EIF(데이터) / EI, EO, EQ(트랜잭션)
- 개발비 = FP × FP당 단가(605,784원, KOSA 2024 개정판, 이전 553,114원에서 9.5% 인상) × 보정계수 + 직접경비 + 이윤
- 순수 개발은 FP, ISP·컨설팅은 투입공수(M/M), 유지관리는 요율 또는 투입공수
- 500FP: 사업 규모 구분 기준값으로 쓰이는 맥락 (구체 제도 근거는 미확인)

## BSC 출제 이력
- 127 정관 1교시: BSC 구성요소 / 125 정관 3교시: BSC 전략맵 작성
- 투자평가(122·123·129), SEM(131), IT 거버넌스(134), ESG(126) 답안의 구성요소로 사용
- 4관점: 재무 ← 고객 ← 내부프로세스 ← 학습과성장 (전략맵 인과 화살표)

## 기술사 문제는 어떻게 출제되나 (2026.10.11 조사)
- 공식 범위 = 한국산업인력공단 "출제기준"(hwp, 큐넷 출제기준 자료실). 기술사는 4년 주기 개정
  - 정보관리기술사 이전판: 2019.1.1~2022.12.31 확인 / 컴시응 현행판: 2023.1.1~2026.12.31 확인
  - 정보관리도 같은 주기라면 141회(2027.2)부터 새 출제기준 적용 가능성 → 큐넷에서 2027판 공지 확인 필요 (추정)
  - [확인 2026-11-15] 새 판 "정보관리기술사(2027.1.1~2030.12.31)" 큐넷 등록(2026.07.03) → [기준_출제기준_2027_정보관리](<2_답안/기준/기준_출제기준_2027_정보관리.md>)
- 출제 방식 (합격수기 기반, 비공식): 교수 + 현직 기술사 출제위원, 문항별 상호 협의, 모범답안 동시 작성, 합격률 약 10% 목표
  - 참고 자료: 사회적 관심 기술, 학회지·잡지·신문 특집, 정부·단체 정기간행물, 학회·기관 세미나, 정부 발주 연구용역 테마, 기출 분석
  - 규칙(출처: 다음 카페 합격수기 글 1건, 공식 규정 확인 못 함): 법규는 최신 개정 기준, 1년 지난 기출 재출제, 25점 문제는 형태를 바꿔 출제, 이론보다 현장 직무 능력
- 우리 분석과 대응: 05번 5대 출처(정부 가이드·법령, 표준, 빅테크, 가트너, 사고) = "정부 간행물·특집 기술", 고전 75% 반복·고전 + AI는 기출 데이터로 확인한 사실이고, 위 "규칙"은 이를 설명하는 비공식 주장일 뿐

%% abbr:start %%
## 약어·두음 풀이
> 이 문서에 나온 약어 36개 · 두음 1개 · 전체 사전 [[기준_약어사전]] · [[기준_두음암기]] · 자동 생성(직접 고치지 말 것)

| 약어 | 뭐의 약자 | 해석 |
|---|---|---|
| **EA** | Enterprise Architecture | 전사 아키텍처 — 업무·데이터·응용·기술 구조의 청사진 |
| **ITA** | Information Technology Architecture | 정보기술아키텍처 (공공 EA의 법정 명칭) |
| **TOGAF** | The Open Group Architecture Framework | 오픈그룹 아키텍처 프레임워크 (EA 표준) |
| **FEAF** | Federal Enterprise Architecture Framework | 미국 연방 EA 프레임워크 |
| **BA** | Business Architecture | 업무 아키텍처 |
| **DA** | Data Architecture | 데이터 아키텍처 |
| **AA** | Application Architecture | 응용 아키텍처 (역할로 쓰면 Application Architect) |
| **TA** | Technical Architecture | 기술 아키텍처 (역할로 쓰면 Technical Architect) |
| **SA** | Security Architecture | 보안 아키텍처 |
| **ISP** | Information Strategy Planning | 정보화전략계획 — 조직 전략에 맞춘 정보화 중장기 계획 |
| **ISMP** | Information System Master Plan | 정보시스템 마스터플랜 — ISP 다음 단계, 구축 사업의 상세 요건·RFP 수립 |
| **RFP** | Request for Proposal | 제안요청서 |
| **IBM** | International Business Machines | IBM |
| **BSP** | Business Systems Planning | 업무 시스템 계획 (IBM, 1970년대 ISP의 기원) |
| **IE** | Information Engineering | 정보공학 (James Martin 방법론) · 투자평가 문맥은 Information Economics |
| **SI** | System Integration | 시스템 통합 (구축 사업) |
| **SM** | System Management | 시스템 운영·유지관리 |
| **NIA** | National Information Society Agency | 한국지능정보사회진흥원 |
| **SW** | Software | 소프트웨어 |
| **GS** | Good Software | GS 인증 — 국산 SW 품질 인증 |
| **CC** | Common Criteria | 공통평가기준 — 보안 제품 인증 (ISO/IEC 15408) |
| **FP** | Function Point | 기능점수 — 사용자 관점 기능 규모로 SW 크기 측정 |
| **ISO** | International Organization for Standardization | 국제표준화기구 |
| **IEC** | International Electrotechnical Commission | 국제전기기술위원회 |
| **IFPUG** | International Function Point Users Group | 국제 기능점수 사용자 그룹 |
| **ILF** | Internal Logical File | 내부 논리 파일 (FP 데이터 기능) |
| **EIF** | External Interface File | 외부 연계 파일 (FP 데이터 기능) |
| **EI** | External Input | 외부 입력 (FP 트랜잭션 기능) |
| **EO** | External Output | 외부 출력 (FP 트랜잭션 기능) |
| **EQ** | External inQuiry | 외부 조회 (FP 트랜잭션 기능) |
| **KOSA** | Korea Software Industry Association | 한국소프트웨어산업협회 |
| **BSC** | Balanced Scorecard | 균형성과표 — 재무·고객·내부 프로세스·학습과 성장 4관점 |
| **SEM** | Strategic Enterprise Management | 전략적 기업경영 — 전략 수립·성과관리 통합 |
| **IT** | Information Technology | 정보기술 |
| **ESG** | Environmental, Social, Governance | 환경·사회·지배구조 |
| **AI** | Artificial Intelligence | 인공지능 |

| 두음 | 토픽 | 풀이 |
|---|---|---|
| **환현정목통** | ISP 절차 | 환경분석→현황분석→정보화전략→목표모델→통합이행계획 |

%% abbr:end %%
