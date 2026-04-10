/*var*/ 
var _tns;//TouchNSwipe
var _slider;//slider
var _cno = 1; //car type(LS, LT, ACTIV, RS);
var _colerno = 1; //coler type(001, 002);
var _vno = "001"; //view type(001, 002);
var swingback = 0;
var swingback2 = 0;

var _intervalId;//
var _userAgent;
$(document).ready(function () {
    _tns = TouchNSwipe.get("slider")//여기서 g1은 data-elem"touchnswipe"가 있는 div의 ID입니다. TouchNSwipe 인스턴스입니다.
    _slider = _tns.slider;
    _userAgent = navigator.userAgent.toLowerCase();

    //페이지 변경시 차종정보 적용
    if(window.location.href.indexOf("cno")!=-1){
        _cno=window.location.href.split("?cno=");
        _cno=_cno[1];
    }

    img(_cno,1);

    $(window).on('resize', function () {
        resize();
    });

    //ios는 전체화면 버튼이 보이지 않도록
    if ((_userAgent.search("ip") > -1)) {
        $(".full").hide();
    }
});
  
//ex의 경우 차종에 따라 컬러선택 버튼을 세팅한다.
function colorChipSet(){
    $(".top .topCon").html("");
    $(".top .topCon").append('<div class="ex"></>')

    for(var i=0;i<(_color[_cno-1]);i++){
        $(".top .topCon").append('<button class="color" onclick="img('+_cno+','+_vno.substring(2,3)+','+(i+1)+')"></button>');
    }
    
    $(".top .color").css("background","url('assets/img/common/outdoor_ui_color_"+_ctype[_cno-1]+".png')")
    for(var i=0;i<10;i++){
        $(".top .color").eq(i).css("background-position",(-72*(i+1))+"px 0px");
    }

    $(".top .topCon").append('<button class="mark" onclick="mark()"></button>')
    $(".top .topCon").append('<button class="exterior" onclick="swap()"></button>')
    
    if ((_userAgent.search("ip") > -1)) {
       
    }else{
        $(".top .topCon").append('<button class="full" onclick="fullscreenToggle()"></button>')
    }

    //메뮤 갯수에 따라 top넓이를 조정
    $(".topCon").css("width",((_color[_cno-1]*80)+430)+"px")
}

//마커 세팅
function markerSet(n, m) {
    m=Number(m.substring(2,3));
    m = m - 1;
    n = n - 1;

    _slider.removeMarkersAt(_slider.index(), true)

    var _t;
    if(window.location.href.indexOf("exterior")!=-1){
        _t=0;    
    }else{
        _t=1;
    }

    //신규 마커 생성
    for (var j = 0; j < _markerTooltips[_t][n][m].length; j++) {

        var _markerXYSplit = _markerXY[_t][n][m][j].split(",");
        _markerX = _markerXYSplit[0];
        _markerY = _markerXYSplit[1];

        console.log(_markerX)
        console.log(_markerY)

        var passmarker1 = '23702310';
        var passmarker2 = '30002100';
        var passmarker3 = '49602110';
        var passmarker4 = '2960710';
        var passmarker5 = '3650550';
        var passmarker6 = '29601560';
        var passmarker7 = '2960910';

        if((_markerX+_markerY) == passmarker1 || (_markerX+_markerY) == passmarker2 || (_markerX+_markerY) == passmarker3 || (_markerX+_markerY) == passmarker4 || (_markerX+_markerY) == passmarker5 || (_markerX+_markerY) == passmarker6 || (_markerX+_markerY) == passmarker7){
            var _markerElem = '<img class="marker" id="' + j + '" data-elem="marker" data-t' +
            'ooltip="' + _markerTooltips[_t][n][m][j] + '" src="assets/img/common/zoom_spot3.png' +
            '">'
        }
        else{
            var _markerElem = '<img class="marker" id="' + j + '" data-elem="marker" data-t' +
            'ooltip="' + _markerTooltips[_t][n][m][j] + '" src="assets/img/common/zoom_spot.png' +
            '">'
        }


        _slider.addMarkersAt(_slider.index(), [new Marker(_markerElem, {
                x: _markerX,
                y: _markerY
            })])
    }

    resize();

    //마커 이벤트 부여(환경에 따라 구분하여 적용)
    if ('ontouchstart' in window) {
        $(".marker").on('touchstart', function (e) {
            //0424 추가 기능
            if($(this).attr("data-tooltip") == "온스타"){
                pop('frame','pdf/Onstar.htm')
            }else{
                pop('marker',e.target.id);
            }
            // pop('marker',e.target.id);
        });
    } else {
        $(".marker").on('click', function (e) {
            if($(this).attr("data-tooltip") == "최저지상고 224mm (20”휠), 226mm (18”휠)" || $(this).attr("data-tooltip") == "29.1도의 접근각 (Approach angle)" || $(this).attr("data-tooltip") == "레드 리커버리 훅" || $(this).attr("data-tooltip") == "카고램프" || $(this).attr("data-tooltip") == "카고램프" || $(this).attr("data-tooltip") == "이지 리프트 앤 로워 테일게이트" || $(this).attr("data-tooltip") == "리어 슬라이딩 글라스" || $(this).attr("data-tooltip") == "BOSE 프리미엄 사운드(앰프, 7스피커)"){
                // 기능 없음
            }else if($(this).attr("data-tooltip") == "온스타"){
                pop('frame','pdf/Onstar.htm')
            }else if($(this).attr("data-tooltip") == "적재함"){
                pop('marker',e.target.id);
                console.log(e.target.id + "아이디 뭐냐?????")
                img2(2,3)
                swingback = 1;
            }else if($(this).attr("data-tooltip") == "언더바디 카메라"){
                pop('marker',e.target.id);
                var videoHTML = '<video width="358" height="158" controls>' +
                '<source src="./js/video.mp4" type="video/mp4">' +
                '</video>';
                $(".textCon").append(videoHTML)
            }
            else{
                pop('marker',e.target.id);
            }
            // pop('marker',e.target.id);
        });
    }
}

//리사이징
function resize() {
    var _innerWidth = self.innerWidth;
    var _innerHeight = self.innerHeight;

    if(window.location.href.indexOf("exterior")!=-1){
         /*
         _slider.vars({
             slideOptions: {
                 minZoom: 0.8
             }
         })
         */
    }else{
        //인테리어는 화면에 꽉차게 배치
        var _ratio = (_innerWidth / _innerHeight).toFixed(2);
        var _zoom;
        if (_ratio < 1.77) {
            //16대 비율 이상일경우만
            _zoom = 2 / _ratio;

        } else {
            _zoom = 1;
        }
        _tns.zoom(_zoom, 0)
        _slider.vars({
            slideOptions: {
                minZoom: _zoom
            }
        })
    }

    //레이어 팝업 크기 조정
    var _infoTextBgHeight = (_innerWidth * 0.8) * (9 / 16)

    $(".textCon").css("height", (_infoTextBgHeight*0.9) + "px");
    $(".textScroll").css("height", (_infoTextBgHeight-20) + "px");

    $(".pop_marker .textScroll").css("height", ((_infoTextBgHeight*0.7)) + "px");
    // $(".pop_etc .textScroll").css("height", ((_infoTextBgHeight*0.9)) + "px");

    // $(".textCon").css("height", "690px");
    // $(".textScroll").css("height", "690px");

    // $(".pop_marker .textScroll").css("height", "690px");
    $(".pop_etc .textScroll").css("height", "690px");

    //화면크기(1100)이하 마커 크기 변경
    if (_innerWidth < 1100) {
        if ($('.marker').attr("src") == "assets/img/common/zoom_spot.png") {
            $('.marker').attr("src", "assets/img/common/zoom_spot_m.png");
        }
    } else {
        if ($('.marker').attr("src") == "assets/img/common/zoom_spot_m.png") {
            $('.marker').attr("src", "assets/img/common/zoom_spot.png");
        }
    }
}

//이미지 변경
function img(n, m, o) {
    var _n = 1;
    var _m = 1;
    var _o = 1;

    //선택 차종에 따라 왼쪽메뉴 활성(focsu)
    if(n>0){
        $(".leftCon button").removeClass("focus");
        $("."+_ctype[n-1]).addClass("focus");

        $(".mark").css("background-position-y", "-100px");
        _marker=true;
    }

    //선택 시점에 따라 하단메뉴 활성(focsu)
    if(m>0){
        $(".bottom button").removeClass("focus");
        $(".bottom button").eq(m-1).addClass("focus");

        $(".mark").css("background-position-y", "-100px");
        _marker=true;
    }

    if (n > 0) {
        _cno = n;
        _n = n;
    } else {
        _n = 1
    }

    //시점(운전석, 전체)
    if (m > 0) {
        _vno = "00" + m;
        _m = m
    } else {
        _m = 1
    }
    
    //컬러
    if(o==undefined){
        o=1;
    }
    if(o>0){
        _colerno=o;
    }

    //console.log(_cno)
    if(window.location.href.indexOf("exterior")!=-1){
        //차종
        //색상
        //뷰타입(1~)

        $('.img').attr("src", "assets/img/body/" + _cno + "/ex_0" + _colerno + "_"+_vno+".png");

        colorChipSet();
    }else{
        if (_vno == "001") {
            $(".seat").css("background-position-y", "-100px");
            $(".all").css("background-position-y", "0px");
        } else {
            $(".seat").css("background-position-y", "0px");
            $(".all").css("background-position-y", "-100px");
        }
        $('.img').attr("src", "assets/img/body/" + _cno + "/in_" + _vno + ".jpg");
    }
    //변경된 이미지에 맞춰 마커세팅
    markerSet(_cno, _vno)
    console.log("아이쒸빠"+_cno+"/"+_vno)
}

function img2(n, m, o) {
    var _n = 1;
    var _m = 1;
    var _o = 1;

    if (n > 0) {
        _cno = n;
        _n = n;
    } else {
        _n = 1
    }

    //시점(운전석, 전체)
    if (m > 0) {
        _vno = "00" + m;
        _m = m
    } else {
        _m = 1
    }
 
    //변경된 이미지에 맞춰 마커세팅
    markerSet2(_cno, _vno)
}

function zoom(n, m) {
    // 부드럽게 확대 축소가 안되고 있음 컨프렐임시 zoom기능을 활용해야 함 현제 scale확인 down이 유지되는동안 scale + 0.1
    // 지속 등의 방법 필요
    if (!m) {
        clearInterval(_intervalId);
        return;
    }
    if (n > 0) {
        _tns.zoomIn(1);
        //_intervalId = setInterval(function(){_tns.zoomIn(1)}, 1000);
    } else {
        _tns.zoomOut(1)
        //_intervalId = setInterval(function(){_tns.zoomOut(1)}, 1000);
    }
}

//전체화면
function fullscreenToggle() {
    if (document.fullscreenElement != null) {
        $(".full").css("background-position-x", "-660px");
        
        if (document.exitFullscreen) {
            //크롬 71에서 오류가 발생하여 try문으로 처리
			try {
				document.exitFullscreen();
			} catch (e) {
				console.log('크롬 71에서 오류' + e);
			}
        } else if (document.webkitExitFullscreen) {/* Safari */
            document.webkitExitFullscreen();
        }else if (document.mozCancelFullScreen) {
			document.mozCancelFullScreen();
		} else if (document.msExitFullscreen) {
			document.msExitFullscreen();
		}
    } else {
        var _document = document.documentElement;
        $(".full").css("background-position-x", "-770px");

        if (_document.requestFullscreen) {
            _document.requestFullscreen();
        } else if (_document.webkitRequestFullscreen) {
            _document.webkitRequestFullscreen();
        }else if (_document.mozRequestFullScreen) {
            _document.mozRequestFullScreen();
        }else if (_document.msRequestFullscreen) {
            _document.msRequestFullscreen();
        }
    }
}

//외관으로 이동
function swap() {
    if(window.location.href.indexOf("exterior")!=-1){
        window.parent.$('.con').attr("src", "interior.html?cno="+_cno);
    }else{
        window.parent.$('.con').attr("src", "exterior.html?cno="+_cno);
    }
}

//마커 감춤, 보이기
var _marker = true;
function mark() {
    if (_marker) {
        $(".mark").css("background-position-y", "0px");
        $(".marker").fadeOut('fast');
        _marker = false;
    } else {
        $(".mark").css("background-position-y", "-100px");
        $(".marker").fadeIn('fast');
        _marker = true;
    }
}

var _ppdata="";
var _scrollTop=0;
function pop(t,n,m){
    
    //창닫기
    if(n=="false"){
        //이전 정보로 복원
        if(m=="re"){
            $(".pop").removeClass("pop_frame");
            $(".pop").addClass("pop_html");

            //
            $(".pop").html(_ppdata);

            //화면 복원시 기억한 scrollTop으로 적용
            $(".popText").on('load', function(){
                var target = $(".popText").contents().find('html, body');
                target.animate({ scrollTop: _scrollTop }, 0);
            });

            _ppdata="";
            return;
        }   

        // $(".pop").fadeOut("fast");
        if(swingback2 == 1){
            $(".pop").hide();
        }else{
            $(".pop").fadeOut("fast");
        }
        if(swingback2 == 1){
            img2(1,0)
            img(0,3,0)
            pop('marker',1);
            img2(2,3)
            swingback2 = 0;
        }
        else if(swingback == 1){
            img2(1,0)
            img(0,3,0)
            swingback = 0;
        }
        return;
    }

    //scrollTop 기억
    _scrollTop=$(".popText").contents().scrollTop(); 

    $(".pop").removeClass("pop_marker");
    $(".pop").removeClass("pop_frame");
    $(".pop").removeClass("pop_html");
    $(".pop").removeClass("pop_etc");

    //영상의 경우 창종료시 이전 창복원을 위해 기억
    if(t=="frame" && m=="youtube"){
        _ppdata=$('.pop').html();
    }

    $('.pop .textCon').html("");
    $(".pop").addClass("pop_"+t);
    
    if(t=="marker"){
        
        $('.pop .textCon').append('<img class="textBg"/>');
        $('.pop .textCon').append('<div class="textScroll"><img class="popText"/></div>');
        $('.pop .textCon').append('<button class="close" onclick="pop(\'\',\'false\')"></button>');
        
        var _l; //LT, PRIMIER, ACTIVE, RS
        var _m; //운전석, 전체

        //if (_vno == '001') {_m = 0;} else {_m = 1;}
        _m = Number(_vno.substring(2,3))-1;
        _l = _cno - 1;

        var _t;
        if(window.location.href.indexOf("exterior")!=-1){
            _t=0;    
        }else{
            _t=1;
        }
        
        $('.pop .textCon .textBg').attr("src","assets/img/modal/" + _markerImgs[_t][_l][_m][n] + "_T.png");
        $('.pop .textCon .popText').attr("src","assets/img/modal/" + _markerImgs[_t][_l][_m][n] + ".png");

    }else if(t=="frame"){
        $('.pop .textCon').append('<img class="textBg"/>');
        $('.pop .textCon').append('<iframe class="popText"/>');
        
        //영상의 경우 창종료시 이전 창복원을 위해 구분
        if(m=="youtube"){
            $('.pop .textCon').append('<button class="close" onclick="pop(\'\',\'false\',\'re\')"></button>');
        }else{
            $('.pop .textCon').append('<button class="close" onclick="pop(\'\',\'false\')"></button>');  
        }
    
        $('.pop .textCon .popText').attr("src", n);
    }else if(t=="html"){
        //alert(navigator.userAgent.toLowerCase());

        $('.pop .textCon').append('<img class="textBg"/>');
        $('.pop .textCon').append('<iframe class="popText"/>');
        $('.pop .textCon').append('<button class="close" onclick="pop(\'\',\'false\')"></button>');

        $('.pop .textCon .textBg').attr("src", "assets/img/modal/"+m+"_T.png");
        $('.pop .textCon .popText').attr("src", n);

        var _userAgent = navigator.userAgent.toLowerCase();
        if ((_userAgent.search("ip") > -1)) {
            setTimeout(function(){
                $('.popText')[0].contentWindow.pageReload();
            }, 500);
        }
    }else{
        $('.pop .textCon').append('<img class="textBg"/>');
        $('.pop .textCon').append('<div class="textScroll"><img class="text"/></div>');
        $('.pop .textCon').append('<button class="close" onclick="pop(\'\',\'false\')"></button>');

        $('.pop .textCon .textBg').attr("src", "assets/img/modal/" + n + "_T.png");
        $(".pop .textCon .textScroll").html('<img class="popText" src="assets/img/modal/' + n + '.png"/>');


    }
    if(swingback2 == 1){
        $(".pop").show();
    }else{
        $(".pop").fadeIn("fast");
    }

    var _innerWidth = self.innerWidth;
    var _infoTextBgHeight = (_innerWidth * 0.8) * (9 / 16)

    $(".textCon").css("height", (_infoTextBgHeight*0.9) + "px");
    $(".textScroll").css("height", (_infoTextBgHeight-20) + "px");

    $(".pop_marker .textScroll").css("height", ((_infoTextBgHeight*0.7)) + "px");

    $(".pop_etc .textScroll").css("height", "690px");
    //resize();
}

function safty(){
    alert("safty function")
    return _safty
}

function initializeTooltips() {
    $('.tooltip').tooltipster({
        animation: 'fade',
        delay: 200,
        theme: 'tooltipster-default',
        trigger: 'hover'
    });
}

//마커 세팅
function markerSet2(n, m) {
    m = Number(m.substring(2,3)) - 1;  // 마커의 뷰 인덱스를 0 기준으로 조정
    n = n - 1;  // 마커의 차종 인덱스를 0 기준으로 조정

    // Clear existing markers from .textCon
    $(".pop_marker .textCon .marker").remove(); // 기존 마커 삭제

    var _t;
    // Determine if the current page is exterior or interior to set the tooltips group
    if (window.location.href.indexOf("exterior") != -1) {
        _t = 0;    
    } else {
        _t = 1;
    }

    // Loop through tooltips and add new markers
    for (var j = 0; j < _markerTooltips[_t][n][m].length; j++) {
        var _markerXYSplit = _markerXY[_t][n][m][j].split(",");
        var _markerX = _markerXYSplit[0];
        var _markerY = _markerXYSplit[1];
        var tooltipContent = _markerTooltips[_t][n][m][j]; // Retrieve tooltip content
        var imageId = _markerImgs[_t][n][m][j];

        var passmarker8 = 'IN_099';
        
        // Creating marker element with inline styles for positioning and tooltip data
        if(imageId == passmarker8){
            var _markerElem = '<img class="marker tooltip plushotspot notouch" id="'+j+'_marker" title="' + tooltipContent + '" data-img="' + imageId + '" style="position: absolute; left: ' + _markerX + 'px; top: ' + _markerY + 'px;" src="assets/img/common/zoom_spot3.png">';
        }else{
            var _markerElem = '<img class="marker tooltip plushotspot" id="'+j+'_marker" title="' + tooltipContent + '" data-img="' + imageId + '" style="position: absolute; left: ' + _markerX + 'px; top: ' + _markerY + 'px;" src="assets/img/common/zoom_spot.png">';
        }
        

        // Append the marker to .textCon inside the .pop_marker
        $(".pop_marker .textCon").append(_markerElem); // Add the marker to .textCon
    }

    // Initialize Tooltipster on newly added markers immediately after they are added
    initializeTooltips();

    // 클릭 이벤트: 마커 클릭 시 이미지 ID와 함께 pop() 함수 호출
    if ('ontouchstart' in window) {
        $(".marker").on('touchstart', function (e) {
            //0424 추가 기능
            if($(this).attr("data-tooltip") == "온스타"){
                pop('frame','pdf/Onstar.htm')
            }else{
                var imgId = $(this).attr("data-img");
                console.log(imgId); // 이미지 ID 로그 출력
                pop('marker', e.target.id, imgId);  // pop 함수 호출 시 이미지 ID도 함께 전달
            }
            // pop('marker',e.target.id);
        });
    } else {
        $(".marker").on('click', function (e) {
            if($(this).attr("src") == 'assets/img/common/zoom_spot3.png'){
                //기능 없음
            }else{
                var element = $(this)
                var currentId = element.attr('id');
                var firstChar = currentId.charAt(0);
                element.attr('id', firstChar);
                console.log("아이디 뭐냐????" + element.attr('id'))
                swingback2 = 1;
                var imgId = $(this).attr("data-img");
                console.log(imgId); // 이미지 ID 로그 출력
                pop('marker', e.target.id, imgId);  // pop 함수 호출 시 이미지 ID도 함께 전달
            }

        });
    }

    // Additional resize logic or adjustments can be implemented here if needed
    resize();

    //마커 이벤트 부여(환경에 따라 구분하여 적용)
}

function initializeTooltips() {
    $('.tooltip').tooltipster({
        animation: 'fade',
        delay: 200,
        theme: 'tooltipster-default',
        trigger: 'hover'
    });
}
