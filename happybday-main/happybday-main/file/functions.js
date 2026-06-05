

// variables
var $win = $(window);
var clientWidth = $win.width();
var clientHeight = $win.height();

$(window).resize(function() {
    var newWidth = $win.width();
    var newHeight = $win.height();
    if (newWidth != clientWidth && newHeight != clientHeight) {
        location.replace(location);
    }
});

(function($) {
	$.fn.typewriter = function() {
		this.each(function() {
			var $ele = $(this), str = $ele.html(), progress = 0;
			$ele.html('');
			function type() {
				var current = str.substr(progress, 1);
				if (current == '<') {
					var tagEnd = str.indexOf('>', progress) + 1;
					var tag = str.substring(progress, tagEnd);
					progress = tagEnd;
					$ele.append(tag);
					if (tag.toLowerCase() == '<br>' || tag.toLowerCase() == '<br/>') {
						setTimeout(type, 800); // 0.8s delay after each line
						return;
					}
				} else {
					$ele.append(current);
					progress++;
				}
				if (progress < str.length) {
					setTimeout(type, 75);
				}
			}
			type();
		});
		return this;
	};
})(jQuery);

function timeElapse(date){
	var current = new Date();
	var seconds = (Date.parse(current) - Date.parse(date)) / 1000;
	var days = Math.floor(seconds / (3600 * 24));
	seconds = seconds % (3600 * 24);
	var hours = Math.floor(seconds / 3600);
	if (hours < 10) {
		hours = "0" + hours;
	}
	seconds = seconds % 3600;
	var minutes = Math.floor(seconds / 60);
	if (minutes < 10) {
		minutes = "0" + minutes;
	}
	seconds = seconds % 60;
	if (seconds < 10) {
		seconds = "0" + seconds;
	}
	var result = days + " Days &nbsp; " + hours + " Hours &nbsp; " + minutes + " Minutes &nbsp; " + seconds + " Seconds"; 
	$("#clock").html(result);
}
