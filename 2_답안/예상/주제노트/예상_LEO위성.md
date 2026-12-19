# 예상 문제: LEO 위성·스타링크 (141·142회 후보, 추정)

## 왜 나올 수 있나
- 기출 흐름: 128회 SATIN(위성-상공-지상 통합망) → 6G(122컴·128컴·130·135) → 138회 AI-Native Network. LEO·스타링크·NTN 자체는 아직 미출제
- 트리거: 국경 간 공급협정 승인(2025.5.30) → 스타링크 국내 서비스 개시(2025.12.4) → 국내 D2D 시험 단계(2026.2)
- 사고 연결: 스타링크 글로벌 장애(2025.7.24) + 국정자원 화재(2025.9.26) → "통신 연속성·이중화" (고전 BCP·DR 블록과 결합 가능)
- 연결 고전 블록: 이동통신 세대, 전파·지연, 라우팅, 핸드오버, BCP·DR, 이중화, 보안

## 근거 레퍼런스 (2026.10.11 웹 확인)
| 자료 | 날짜 | 핵심 |
|---|---|---|
| 저궤도 위성통신 기술개발사업 예타 통과 | 2024.5.23 | 2025~2030, 3,199.9억 원, 통신위성 2기, 11대 핵심기술, 3GPP NTN 기반 |
| 과기정통부 국경 간 공급협정 승인 | 2025.5.30 | 스타링크코리아-스페이스X, 원웹-한화시스템·KT SAT. 심사: 안정성·경쟁 영향·이용자 보호 |
| 스타링크 국내 서비스 개시 | 2025.12.4 | 주거용 월 8.7만 원, 장비 55만 원, 리셀러 SK텔링크·KT SAT |
| 국내 D2D 현황 | 2026.2 | B2B 중심, D2D는 시험 단계, 실내 수신 제한 |
| 스타링크 글로벌 장애 | 2025.7.24 | 약 2.5시간, 내부 SW 서비스 장애(단일 장애점), 연결성 16%로 하락 |
| 3GPP NTN 진화 | Rel-17~20 | 17 투명 페이로드 → 18 Ka밴드 → 19 재생 페이로드·Store & Forward → 20(연구) 위성 음성·다중 궤도 |

## 1교시 (10점) 후보 4개
| # | 문제 | III 차별화 |
|---|---|---|
| L01 | 저궤도(LEO) 위성통신 | GEO·MEO·LEO 비교 |
| L02 | NTN의 투명 페이로드와 재생 페이로드 비교 | 3GPP 릴리스 연계 |
| L03 | 위성-단말 직접통신(D2D) | 전용 안테나 위성 인터넷과 비교 |
| L04 | 위성 간 링크(ISL) | RF ISL vs 광(레이저) ISL |

## 2~4교시 (25점) 후보 3개
### M1. 스타링크 국내 서비스 (동향형)
스페이스X의 스타링크가 2025년 12월 국내 서비스를 개시하였다. 다음을 설명하시오.
가. 저궤도(LEO) 위성통신의 개념과 GEO·MEO 위성통신 비교
나. 저궤도 위성 인터넷 시스템의 구성요소(위성, 위성 간 링크, 게이트웨이, 사용자 단말)
다. 국내 통신 산업 영향과 대응방안

### M2. 3GPP NTN (표준형)
6G 위성-지상 통합망을 위한 3GPP NTN에 대하여 다음을 설명하시오.
가. NTN의 개념과 구성
나. 3GPP 릴리스별 NTN 표준 진화(Rel-17~19)
다. 위성-지상 통합망 구축 시 기술적 고려사항

### M3. 통신 연속성 (고전 BCP·DR + LEO)
국가정보자원관리원 화재(2025.9.26)와 스타링크 글로벌 장애(2025.7.24)를 계기로 통신 인프라의 연속성 확보가 중요해지고 있다. 다음을 설명하시오.
가. 지상 통신망 단일 장애의 위험과 위성통신 백업의 필요성
나. 지상망-위성망 하이브리드 이중화 구성 방안
다. 위성통신망 자체의 장애·보안 위험과 대응방안

답안: 답안지/답안_예상_LEO위성.md

## 출처
- 예타 통과: https://www.ddaily.co.kr/page/view/2024052309505754564
- 공급협정 승인: http://www.boannews.com/news/articleView.html?idxno=137471
- 서비스 개시: https://www.khan.co.kr/article/202512031743011
- D2D 현황: https://news.bizwatch.co.kr/article/mobile/2026/02/13/0027
- 글로벌 장애: https://www.telecomstechnews.com/news/starlink-global-outage-software-failure-2025/
- 3GPP NTN 진화: https://www.connectivity.technology/2026/04/the-evolution-of-ntn-in-3gpp-from.html

%% abbr:start %%
## 약어·두음 풀이
> 이 문서에 나온 약어 16개 · 전체 사전 [[기준_약어사전]] · [[기준_두음암기]] · 자동 생성(직접 고치지 말 것)

| 약어 | 뭐의 약자 | 해석 |
|---|---|---|
| **LEO** | Low Earth Orbit | 저궤도 (약 300~1,500km) |
| **SATIN** | Satellite-Aerial-Terrestrial Integrated Network | 위성-상공-지상 통합형 무선 네트워크 (128회 기출) |
| **AI-Native** | AI-Native | 처음부터 AI를 내장한 (네트워크·시스템) |
| **NTN** | Non-Terrestrial Network | 비지상망 — 위성·HAPS 등 |
| **D2D** | Direct-to-Device | 단말 직접 연결 (위성 ↔ 일반 단말) |
| **BCP** | Business Continuity Planning | 업무연속성계획 — 재해 때도 핵심 업무를 이어가는 계획 |
| **DR** | Disaster Recovery | 재해복구 |
| **KT** | Korea Telecom | KT (옛 한국통신) |
| **SAT** | Satellite | 위성 (KT SAT = KT의 위성 자회사) |
| **SK** | Sunkyong | SK 그룹 (옛 선경) |
| **B2B** | Business to Business | 기업 간 거래 |
| **SW** | Software | 소프트웨어 |
| **GEO** | Geostationary Earth Orbit | 정지궤도 (35,786km) |
| **MEO** | Medium Earth Orbit | 중궤도 (약 7,000~25,000km) |
| **ISL** | Inter-Satellite Link | 위성 간 링크 (레이저·RF) |
| **RF** | Radio Frequency | 무선 주파수 |

%% abbr:end %%
