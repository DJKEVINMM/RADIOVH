var hlsPlayer = null;
var hlsVideoTag = null;
var html5AudioTag = null;
var html5AudioTagPlaying = false;
var playLoadingEvent = false;
var playRetryCount = 0;

;(function($){

    function radioReplay() {
        if(playRetryCount < 10) {
            hlsVideoTag.load();
            hlsVideoTag.play();
            playRetryCount++;
            console.log(' playRetryCount: '+playRetryCount);
        }
    };

    function audioEventPause() {
        //console.log(' audioEventPause() ');
        if(playLoadingEvent && html5AudioTagPlaying) {
          radioReplay();
        }
    }

    function audioEventPlaying() {
        //console.log(' audioEventPlaying() ');
        playLoadingEvent = false;
        playRetryCount = 0;
    }

    function audioEventPlay() {
        //console.log(' audioEventPlay() ');
        playLoadingEvent = true;
    }

    var first_radio_paying = true;
    function playHlsPlayer(audioSrc, audioType){
        
        if(first_radio_paying) {
            hlsVideoTag = document.getElementById('popular-audio-2-tag');
            
            hlsVideoTag.addEventListener("pause", audioEventPause);
            hlsVideoTag.addEventListener("playing", audioEventPlaying);
            hlsVideoTag.addEventListener("play", audioEventPlay); 
            
            first_radio_paying = false;
        }

        if (audioType == 'html5' || hlsVideoTag.canPlayType('application/vnd.apple.mpegurl')) {
            hlsVideoTag.src = audioSrc;
        } else if (Hls.isSupported()) {
            hlsPlayer = new Hls();
            hlsPlayer.loadSource(audioSrc);
            hlsPlayer.attachMedia(hlsVideoTag);
        }
            
        hlsVideoTag.play();
    }

    function playStopRadio() {
        var audioType = $('.radio-player .play-serv-2').data('audiotype');
        var audioSource = $('.radio-player .play-serv-2').data('source');
        if(!html5AudioTagPlaying) {
            playHlsPlayer(audioSource, audioType);
            html5AudioTagPlaying = true;
            $('.radio-player .play-serv-2').addClass('playing');       
        } else {
            hlsVideoTag.pause();
            html5AudioTagPlaying = false;
            if($('.radio-player .play-serv-2').hasClass('playing')) {
                $('.radio-player .play-serv-2').removeClass('playing');
            } else {
                $('.radio-players .hro-btn').removeClass('playing');
                playHlsPlayer(audioSource, audioType);
                $('.radio-player .play-serv-2').addClass('playing'); 
                html5AudioTagPlaying = true;
            }
        }
    }

    $('.box-radio').click(function(e){
        playStopRadio();
    });

})(jQuery);