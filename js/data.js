//marker
//툴팁
var _markerTooltips=new Array();
_markerTooltips[0]=new Array();
_markerTooltips[1]=new Array();
_markerTooltips[2]=new Array();

_markerTooltips[0][0]=new Array();
_markerTooltips[0][1]=new Array();
// _markerTooltips[0][2]=new Array();
// _markerTooltips[0][3]=new Array();
_markerTooltips[1][0]=new Array();
// _markerTooltips[1][1]=new Array();
// _markerTooltips[1][2]=new Array();
// _markerTooltips[1][3]=new Array();
// _markerTooltips[2][0]=new Array();

/*ex*/

_markerTooltips[0][0].push(
    ['2.7T 직분사 가솔린엔진 / 8단 자동변속기','레드 리커버리 훅','Z71-X 스페셜 에디션'],
    ['최저지상고 224mm (20”휠), 226mm (18”휠)','자동 디퍼렌셜 잠금 장치','29.1도의 접근각 (Approach angle)','Z71-X 스페셜 에디션','올 터레인 타이어','Z71-X 스페셜 에디션'],
    ['스토우플렉스 테일게이트','적재함','이지 리프트 & 로워 테일게이트 (미드포지션)','트레일러링 관련 기술들','리어 범퍼 코너스텝','카고램프','사이드머플러','리어 슬라이딩 글라스']
)

// _markerTooltips[0][1].push(
//     ['2.7T 직분사 가솔린엔진 / 8단 자동변속기','레드 리커버리 훅'],
//     ['최저지상고 224mm (20”휠), 226mm (18”휠)','자동 디퍼렌셜 잠금 장치','29.1도의 접근각 (Approach angle)'],
//     ['스토우플렉스 테일게이트','Tie-Downs','Mid-Position Tailgate','트레일러링 관련 기술들','리어 범퍼 코너스텝','적재함 파워아웃렛','카고램프','사이드머플러']
// )

_markerTooltips[0][1].push(
    [],
    [],
    ['Tie-downs','적재함 파워아웃렛','[적재함 사이즈 : 길이/너비/높이(mm): 1,574 / 1,494 / 548], [적재함 용량 : 1,186 리터]','스프레이온 베드라이너']
)


_markerTooltips[1][0].push(
    ['오프로드 퍼포먼스 디스플레이','언더바디 카메라','드라이브 모드','Autotrac 액티브 4x4','11.3인치 컬러 터치스크린','무선충전','통합형 트레일러 브레이크','타이어 공기압 감소 모드','11인치 컬러 클러스터'],
    ['자동 열선 스티어링 휠','앞좌석 자동 열선 / 통풍 시트','운전석 8way 전동시트 & 전동 요추받침','센터 콘솔 스토리지','뒷좌석 히든 스토리지','Z71-X 스페셜 에디션','Z71-X 스페셜 에디션','온스타','BOSE 프리미엄 사운드(앰프, 7스피커)']
)


//이미지
var _markerImgs=new Array();
_markerImgs[0]=new Array();
_markerImgs[1]=new Array();
_markerImgs[2]=new Array();

_markerImgs[0][0]=new Array();
_markerImgs[0][1]=new Array();

_markerImgs[1][0]=new Array();
// _markerImgs[1][1]=new Array();

// _markerImgs[2][0]=new Array();


/*ex*/
_markerImgs[0][0].push(
    ['EX_003','EX_013','EX_029'],
    ['EX_025','EX_026','EX_027','EX_029','EX_030','EX_029'],
    ['EX_006','EX_031','EX_008','EX_010','EX_015','EX_017','EX_028','EX_031']
);
// _markerImgs[0][1].push(
//     ['EX_003','EX_013'],
//     ['EX_025','EX_026','EX_027'],
//     ['EX_006','EX_007','EX_008','EX_010','EX_015','EX_016','EX_017','EX_028']
// );
_markerImgs[0][1].push(
    [],
    [],
    ['EX_007','EX_016','IN_099','IN_099']
);

_markerImgs[1][0].push(
    ['IN_001','IN_002','IN_004','IN_005','IN_011','IN_012','IN_014','IN_023','IN_024'],
    ['IN_018','IN_019','IN_020','IN_021','IN_022','EX_029','EX_029','IN_027','IN_025']
);


//좌표
var _markerXY=new Array();
_markerXY[0]=new Array();
_markerXY[1]=new Array();
_markerXY[2]=new Array();

_markerXY[0][0]=new Array();
_markerXY[0][1]=new Array();
// _markerXY[0][2]=new Array();
// _markerXY[0][3]=new Array();
_markerXY[1][0]=new Array();
// _markerXY[1][1]=new Array();
// _markerXY[1][2]=new Array();
// _markerXY[1][3]=new Array();
// _markerXY[2][0]=new Array();

/*ex*/
_markerXY[0][0].push(
    ['2970,1270','2370,2310','2972,1542'],
    ['3000,2100','2040,1900','4960,2110','1200,1960','1900,2100','3500,1950'],
    ['2880,1420','2960,1120','3040,1420','2955,2240','3930,2067','2960,710','3830,2340','2960,910']
);

_markerXY[0][1].push(
    [],
    [],
    ['2360,900','2360,1000','2240,1470','2070,1690']
);


_markerXY[1][0].push(
    ['2360,900','2360,1000','2155,1600','2000,1600','1980,900)','2110,1520','1260,1570','1980,1050','1440,970'],
    ['3030,420','3260,1780','2728,1156','2410,1180','1100,1620','1700,1700','2780,1010','3440,710','3650,550']
);


// _markerXY[1][1].push(
//     ['2560,750','2560,860','2550,1730','2350,1740','2090,760','2330,1530','1000,1670','2090,950','1300,900'],
//     ['3030,420','3260,1780','2728,1156','2410,1180','1100,1620']
// );


//자동차 색상 color갯수
var _color=new Array();
_color=[6];

//자동차 타입
var _ctype=new Array();
_ctype=['RS'];