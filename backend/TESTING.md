# S11 방문자 카운터 자동화 테스트

PowerShell에서 이 backend 폴더를 연 뒤 실행합니다.

```powershell
.\.venv-win\Scripts\python.exe -m unittest discover -s tests -v
```

다른 PC에서 처음 준비할 때(Windows용 Python 설치 필요):

```powershell
py -m venv .venv-win
.\.venv-win\Scripts\python.exe -m pip install -r requirements-test.txt
.\.venv-win\Scripts\python.exe -m unittest discover -s tests -v
```

Moto가 가상의 DynamoDB를 메모리에 만듭니다. 테스트용 자격 증명을 사용하며 실제 AWS 테이블이나 방문자 수를 변경하지 않습니다. Lambda 원본 코드를 그대로 불러와 검사합니다.

## 검사 항목
- 첫 방문 시 누적/오늘 카운트 생성
- 같은 날 방문할 때 두 카운트 증가
- 한국 시간 자정 전후 오늘 카운트 초기화, 누적 유지
- 기존 누적 카운트만 있는 데이터와 호환
- 다른 요청이 먼저 날짜를 변경했을 때 재시도(충돌을 재현하며 실제 병렬 부하 테스트는 아님)
- 충돌이 계속되면 제한된 횟수만 재시도
- 접근 거부 오류를 성공으로 처리하지 않음
- JSON 정수 응답과 캐시 방지 헤더

## 범위
로컬 Lambda 로직과 가상 DynamoDB 동작을 검증합니다. 실제 IAM 권한, API Gateway 통합/CORS, 브라우저 화면, 실제 AWS 동시성은 별도 통합 검증 대상입니다. 현재 클라우드의 코드와 로컬 파일이 같은지도 배포 시 확인해야 합니다.

테스트 파일은 S3에 올리지 않습니다. 이후 CI 단계에서 같은 명령을 실행하도록 연결할 수 있습니다.
