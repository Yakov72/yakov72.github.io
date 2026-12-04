// Garden Gnome Software - Skin
// Pano2VR 6.1.14/18105
// Filename: moloko-html-20-C-baner.ggsk
// Generated 2026-12-04T10:03:40

function pano2vrSkin(player,base) {
	player.addVariable('var1', 1, 0);
	var me=this;
	var skin=this;
	var flag=false;
	var skinKeyPressed = 0;
	this.player=player;
	this.player.skinObj=this;
	this.divSkin=player.divSkin;
	this.ggUserdata=player.userdata;
	this.lastSize={ w: -1,h: -1 };
	var basePath="";
	// auto detect base path
	if (base=='?') {
		var scripts = document.getElementsByTagName('script');
		for(var i=0;i<scripts.length;i++) {
			var src=scripts[i].src;
			if (src.indexOf('skin.js')>=0) {
				var p=src.lastIndexOf('/');
				if (p>=0) {
					basePath=src.substr(0,p+1);
				}
			}
		}
	} else
	if (base) {
		basePath=base;
	}
	this.elementMouseDown=[];
	this.elementMouseOver=[];
	var cssPrefix='';
	var domTransition='transition';
	var domTransform='transform';
	var prefixes='Webkit,Moz,O,ms,Ms'.split(',');
	var i;
	var hs,el,els,elo,ela,elHorScrollFg,elHorScrollBg,elVertScrollFg,elVertScrollBg,elCornerBg;
	if (typeof document.body.style['transform'] == 'undefined') {
		for(var i=0;i<prefixes.length;i++) {
			if (typeof document.body.style[prefixes[i] + 'Transform'] !== 'undefined') {
				cssPrefix='-' + prefixes[i].toLowerCase() + '-';
				domTransition=prefixes[i] + 'Transition';
				domTransform=prefixes[i] + 'Transform';
			}
		}
	}
	
	player.setMargins(0,0,0,0);
	
	this.updateSize=function(startElement) {
		var stack=[];
		stack.push(startElement);
		while(stack.length>0) {
			var e=stack.pop();
			if (e.ggUpdatePosition) {
				e.ggUpdatePosition();
			}
			if (e.hasChildNodes()) {
				for(var i=0;i<e.childNodes.length;i++) {
					stack.push(e.childNodes[i]);
				}
			}
		}
	}
	
	this.callNodeChange=function(startElement) {
		var stack=[];
		stack.push(startElement);
		while(stack.length>0) {
			var e=stack.pop();
			if (e.ggNodeChange) {
				e.ggNodeChange();
			}
			if (e.hasChildNodes()) {
				for(var i=0;i<e.childNodes.length;i++) {
					stack.push(e.childNodes[i]);
				}
			}
		}
	}
	player.addListener('changenode', function() { me.ggUserdata=player.userdata; me.callNodeChange(me.divSkin); });
	
	var parameterToTransform=function(p) {
		var hs='translate(' + p.rx + 'px,' + p.ry + 'px) rotate(' + p.a + 'deg) scale(' + p.sx + ',' + p.sy + ')';
		return hs;
	}
	
	this.findElements=function(id,regex) {
		var r=[];
		var stack=[];
		var pat=new RegExp(id,'');
		stack.push(me.divSkin);
		while(stack.length>0) {
			var e=stack.pop();
			if (regex) {
				if (pat.test(e.ggId)) r.push(e);
			} else {
				if (e.ggId==id) r.push(e);
			}
			if (e.hasChildNodes()) {
				for(var i=0;i<e.childNodes.length;i++) {
					stack.push(e.childNodes[i]);
				}
			}
		}
		return r;
	}
	
	this.addSkin=function() {
		var hs='';
		this.ggCurrentTime=new Date().getTime();
		el=me._loader=document.createElement('div');
		el.ggId="loader";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		el.ggVisible=true;
		el.className="ggskin ggskin_container ";
		el.ggType='container';
		hs ='';
		hs+='height : 74px;';
		hs+='left : -10000px;';
		hs+='position : absolute;';
		hs+='top : -10000px;';
		hs+='visibility : inherit;';
		hs+='width : 224px;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style[domTransform + 'Origin']='50% 50%';
		me._loader.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._loader.ggUpdatePosition=function (useTransition) {
			if (useTransition==='undefined') {
				useTransition = false;
			}
			if (!useTransition) {
				this.style[domTransition]='none';
			}
			if (this.parentNode) {
				var pw=this.parentNode.clientWidth;
				var w=this.offsetWidth;
					this.style.left=(this.ggDx + pw/2 - w/2) + 'px';
				var ph=this.parentNode.clientHeight;
				var h=this.offsetHeight;
					this.style.top=(this.ggDy + ph/2 - h/2) + 'px';
			}
		}
		el=me._loader_image=document.createElement('div');
		els=me._loader_image__img=document.createElement('img');
		els.className='ggskin ggskin_loader_image';
		hs='data:image/png;base64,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';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		els.setAttribute('style','position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;');
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="loader_image";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='height : 62px;';
		hs+='left : 5px;';
		hs+='position : absolute;';
		hs+='top : 6px;';
		hs+='visibility : inherit;';
		hs+='width : 217px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style[domTransform + 'Origin']='50% 50%';
		me._loader_image.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._loader_image.ggUpdatePosition=function (useTransition) {
		}
		me._loader.appendChild(me._loader_image);
		el=me._bar=document.createElement('div');
		els=me._bar__img=document.createElement('img');
		els.className='ggskin ggskin_bar';
		hs='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALcAAAAMCAYAAAAgYywpAAABO0lEQVRoge3ZzUqbURCH8V/iaSqmDdSvTQV33kRX3Te32k1X3ejFSPETazQRm7xJupikBnEjFMOBeWA4HN7NWTwM/3mn9e14soHWC5UkNTF/XgUdFLxbnAVtKXhSD3PM0CxqgqbgA7or56YQvr2edybJq5lhjEeMMMSoYAf72MMnIfkmNtbzziR5NVMh9hC/cYXLggMc4jN20cN7EU+SpAYa/MEdrvELnSLEPhKS74jO3ZGdO6mHqYglQ+Fwlxe684+v5cvbvitJ/g/9k+bn6r2IfNITnXrSP2m+y8yd1MUyc9+LWHKOq4JTkVkG2MZHIXdm7qQWGk9y3wi5zwouFh9uhNhbYqDMX4FJLczEQPkgBB9gUMSE+YhbMUgulzm5xElqYe5peTMWoo+LEH'+
			'ssrG/L7WRSJ8st5b/6C991UoJ0YeLwAAAAAElFTkSuQmCC';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		els.setAttribute('style','position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;');
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="bar";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='height : 12px;';
		hs+='left : 20px;';
		hs+='position : absolute;';
		hs+='top : 22px;';
		hs+='visibility : inherit;';
		hs+='width : 183px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style[domTransform + 'Origin']='0% 50%';
		me._bar.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._bar.ggUpdatePosition=function (useTransition) {
		}
		me._loader.appendChild(me._bar);
		el=me._tip=document.createElement('div');
		els=me._tip__img=document.createElement('img');
		els.className='ggskin ggskin_tip';
		hs='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACsAAAAbCAYAAADlJ3ZtAAAFWklEQVRYhe2YX3IbNxKHv+4GZoZDiaJkxrK8edm3vUYOkAPsOXOAHGZT2Y1sxfpHcjgDoPNAjjxSZMVZe2trq7arulAznAI+NH5ANyjuzv+K6X8b4M9YmD58/2P62v3LpJVnfi+H9sXl/eG7PWZ46aN/w2Ti+uQZHgP7xMvEP2lfC1YnLk+ep/4A2gbYJNIBME/azCci/SWwI5hNYOzQpwGhMiKF4LL/JggKuAhFnFwZg8KgQr9JDEA69DnCfxHsuKQjoB08ArEyKndqE2ov1Aq1KxUQohLdEROKQHboDLYubA22xdh0mW4yxsCTCH8u7HQpHwECdVRm7jTA3IS5wFyNuQktMBOnMiUYiB5ABdYOt8CNw03l3FSBu+xs1vlBy8Pnwo7am0YxPAGcqX'+
			'KkcIywEDhRWKpyAiyCcqxOa0oVTIJAUWEA1gI37lw5XDpcCh7zfqtNN5wykcOnYKcRnEaxAZogHIlzrHAicAqcGqxMWKlwZsKZqSyCchSEJgrBBFUhi9AjrIEPpXBZnNPizBRhV8jZPc2MYZsfNt+LsFPQh0iOkKp7SBVeibNS5XVQ3gQ4jyYrg7OoLKLSVkqsjFAJogIquAi5OF0uvOqdk+Q0OSOHSXTFWbuzDZH+bnjYcP4SrAI2N2KGupT9cgfhJAhnwCoor03kbVTeBuW8El43xmllHDVGVZtoG6BVSnsYJRWsQBgKcVuo7gcPXcIHYZczH7JzVZm0Gb/rE8bHzfYsrACyqtFdwQxipTQBWoHjYLKMsDLlTVS+rZS3lXHRKOdtkOU80s6NuAj4LEo5CuTG8FrBQXaZsknoOmO3vdfB5fgOll3x076wTMJ8gMYg'+
			'lMdJ5ZMykL+dSHW5JYhQNYG2EZZ14JvW5ELgXJWLIFxE4U1UvqmNxcyYHQUJ8wjHAZ8pzIJobaAKXqArcD84NwMOokPxODhNhllUmkFptGBBRZvgus2PU/TvYH/4LvRA/8wkANikl/P4wabZKguIC5jgQRATCHv9uiquCZdD6tUDnvjvx3kK69//mMLhfZgZdYamEebAUW2cViZ/r5SLxvjLquavy1q+VXhlwjII7bKiPqtF5wGvDY+Cq+BRkN5hk5DbAVknz31mSIUuwaY42+J0OCkVz12h8BlJYTwu8jYzANIDUfFdxoN6CUKKRnfdy8bu/SoqF5Vy3hqrWWB5HGkXgXBcoUEwAep9rCWBbxJpk+g2iZtt9quhcFWca3fuC2xNJIn7CPsA/BLso4gP+5mmXWaojF3Xszbz2wC/RuV9UPllrZyHgVXV+WllHNVG2y'+
			'gxKFapiCmukLLTpey3vfNucP4xFH7aFX5JzvVQWHfJdyYPBc0fJoXE/pwdZ5YP7wZg5862wF3KXBflfZ/5l2U/DcoqCK+CylnMLINyEpVZUOqAm+0l0Yuwcecmw7tc+Dk7P/WZf+4KH3bJ1wP0k4rsRRmMlieuB9Ae6IbCFrgDrtVp3bkscOTCIjuLofhJbyw0cVyZHOk+i1UmoEpW6IC7Ar+6874473aFd7vsHwpsN4meZyqvzylkprIY64X+EPnNULgHKqDywsyEVmCW076QcbwVqJNKVEFDoYiQxNkC6wK3BW767HepcJ/3Exl4Ro5/tkQcJTFGewTv2GemezOqoFSlUPVOJU7lTgSPDpIEEZGMe28q/VB8687OoSvO7m5f146ye2RfUnyPMx+L5QRol+m6/Ki2CF4wF8x9f8iLuIuTpXgenEEh33+EfBb0S2FH'+
			'm0b76ZVGurxvd8NDohDAFwFwfJMetDm93jxrX/vC+BR8enkcQQG4/ZgJx/P0xcsigPz/T47/kP0G1FmOvBNKL5oAAAAASUVORK5CYII=';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		els.setAttribute('style','position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;');
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="tip";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='height : 27px;';
		hs+='left : 6px;';
		hs+='position : absolute;';
		hs+='top : 14px;';
		hs+='visibility : inherit;';
		hs+='width : 43px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style[domTransform + 'Origin']='50% 50%';
		me._tip.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._tip.ggUpdatePosition=function (useTransition) {
		}
		me._loader.appendChild(me._tip);
		el=me._text_3=document.createElement('div');
		els=me._text_3__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text 3";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='height : 21px;';
		hs+='left : 21px;';
		hs+='position : absolute;';
		hs+='top : 36px;';
		hs+='visibility : inherit;';
		hs+='width : 184px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style[domTransform + 'Origin']='50% 50%';
		hs ='position:absolute;';
		hs += 'box-sizing: border-box;';
		hs+='cursor: default;';
		hs+='left: 0px;';
		hs+='top:  0px;';
		hs+='width: 184px;';
		hs+='height: 21px;';
		hs+='border: 0px solid #000000;';
		hs+='color: rgba(15,15,15,1);';
		hs+='text-align: center;';
		hs+='white-space: nowrap;';
		hs+='padding: 0px 2px 0px 2px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._text_3.ggUpdateText=function() {
			var hs="<font face=\"Tahoma\"><b>Loading  "+(player.getPercentLoaded()*100.0).toFixed(0)+" % \/ "+(100.0).toFixed(1)+" kB<\/b><\/font>";
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._text_3.ggUpdateText();
		player.addListener('downloadprogress', function() {
			me._text_3.ggUpdateText();
		});
		el.appendChild(els);
		me._text_3.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._text_3.ggUpdatePosition=function (useTransition) {
		}
		me._loader.appendChild(me._text_3);
		me.divSkin.appendChild(me._loader);
		el=me._text_1=document.createElement('div');
		els=me._text_1__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text 1";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1.3,sy:1.3 };
		el.ggVisible=false;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='height : 56px;';
		hs+='left : 277px;';
		hs+='position : absolute;';
		hs+='top : 9px;';
		hs+='visibility : hidden;';
		hs+='width : 492px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style[domTransform + 'Origin']='50% 50%';
		el.style[domTransform]=parameterToTransform(el.ggParameter);
		hs ='position:absolute;';
		hs += 'box-sizing: border-box;';
		hs+='cursor: default;';
		hs+='left: 0px;';
		hs+='top:  0px;';
		hs+='width: 492px;';
		hs+='height: 56px;';
		hs+='border: 0px solid #00ff7f;';
		hs+='color: rgba(255,255,255,1);';
		hs+='text-align: left;';
		hs+='white-space: nowrap;';
		hs+='padding: 0px 2px 0px 2px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._text_1.ggUpdateText=function() {
			var hs="<b><i>"+me.ggUserdata.title+"<\/i><\/b>";
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._text_1.ggUpdateText();
		player.addListener('changenode', function() {
			me._text_1.ggUpdateText();
		});
		el.appendChild(els);
		me._text_1.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._text_1.onclick=function (e) {
			player.openNext(player.hotspot.url,"");
		}
		me._text_1.ggUpdatePosition=function (useTransition) {
		}
		me.divSkin.appendChild(me._text_1);
		el=me._svg_1=document.createElement('div');
		els=me._svg_1__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		me._svg_1__img.setAttribute('src',basePath + 'baner/svg_1.svg');
		els.setAttribute('style','position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;');
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Svg 1";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 37px;';
		hs+='left : 8px;';
		hs+='position : absolute;';
		hs+='top : 7px;';
		hs+='visibility : inherit;';
		hs+='width : 132px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style[domTransform + 'Origin']='50% 50%';
		me._svg_1.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._svg_1.onclick=function (e) {
			player.openUrl("https:\/\/belozorie.ru\/","");
		}
		me._svg_1.ggUpdatePosition=function (useTransition) {
		}
		me.divSkin.appendChild(me._svg_1);
		el=me._dropdown_menu=document.createElement('div');
		el.ggId="Dropdown Menu";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		el.ggVisible=true;
		el.className="ggskin ggskin_container ";
		el.ggType='container';
		hs ='';
		hs+='height : 155px;';
		hs+='position : absolute;';
		hs+='right : 4px;';
		hs+='top : 4px;';
		hs+='visibility : inherit;';
		hs+='width : 189px;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style[domTransform + 'Origin']='50% 50%';
		me._dropdown_menu.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._dropdown_menu.ggUpdatePosition=function (useTransition) {
		}
		el=me._dropdown_background=document.createElement('div');
		el.ggId="Dropdown Background";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : rgba(68,68,68,0.784314);';
		hs+='border : 0px solid #ffffff;';
		hs+='cursor : default;';
		hs+='height : 90px;';
		hs+='left : -154px;';
		hs+='position : absolute;';
		hs+='top : 23px;';
		hs+='visibility : hidden;';
		hs+='width : 349px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style[domTransform + 'Origin']='50% 50%';
		me._dropdown_background.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._dropdown_background.ggUpdatePosition=function (useTransition) {
		}
		el=me._dropdown_scrollarea=document.createElement('div');
		els=me._dropdown_scrollarea__content=document.createElement('div');
		els.className='ggskin ggskin_subelement ggskin_scrollarea';
		el.ggContent=els;
		el.appendChild(els);
		el.ggHorScrollVisible = false;
		el.ggVertScrollVisible = false;
		el.ggContentLeftOffset = 0;
		el.ggContentTopOffset = 0;
		el.ggDragInertiaX = 0;
		el.ggDragInertiaY = 0;
		el.ggVPercentVisible = 1.0;
		el.ggHPercentVisible = 1.0;
		hs ='';
		hs+='height : 22px;';
		hs+='left : 0px;';
		hs+='overflow : visible;';
		hs+='position : absolute;';
		hs+='top : 0px;';
		hs+='width : 322px;';
		hs+="";
		els.setAttribute('style',hs);
		me._dropdown_scrollarea.ggScrollByX = function(diffX) {
			if(!me._dropdown_scrollarea.ggHorScrollVisible || diffX == 0 || me._dropdown_scrollarea.ggHPercentVisible >= 1.0) return;
			me._dropdown_scrollarea.ggScrollPosX = (me._dropdown_scrollarea__horScrollFg.offsetLeft + diffX);
			me._dropdown_scrollarea.ggScrollPosX = Math.max(me._dropdown_scrollarea.ggScrollPosX, 0);
			me._dropdown_scrollarea.ggScrollPosX = Math.min(me._dropdown_scrollarea.ggScrollPosX, me._dropdown_scrollarea__horScrollBg.offsetWidth - me._dropdown_scrollarea__horScrollFg.offsetWidth);
			me._dropdown_scrollarea__horScrollFg.style.left = me._dropdown_scrollarea.ggScrollPosX + 'px';
			let percentScrolled = me._dropdown_scrollarea.ggScrollPosX / (me._dropdown_scrollarea__horScrollBg.offsetWidth - me._dropdown_scrollarea__horScrollFg.offsetWidth);
			me._dropdown_scrollarea__content.style.left = -(Math.round((me._dropdown_scrollarea.ggContentWidth * (1.0 - me._dropdown_scrollarea.ggHPercentVisible)) * percentScrolled)) + me._dropdown_scrollarea.ggContentLeftOffset + 'px';
			me._dropdown_scrollarea.ggScrollPosXPercent = (me._dropdown_scrollarea__horScrollFg.offsetLeft / me._dropdown_scrollarea__horScrollBg.offsetWidth);
		}
		me._dropdown_scrollarea.ggScrollByXSmooth = function(diffX) {
			if(!me._dropdown_scrollarea.ggHorScrollVisible || diffX == 0 || me._dropdown_scrollarea.ggHPercentVisible >= 1.0) return;
			var scrollPerInterval = diffX / 25;
			var scrollCurrX = 0;
			var id = setInterval(function() {
				scrollCurrX += scrollPerInterval;
				me._dropdown_scrollarea.ggScrollPosX += scrollPerInterval;
				if (diffX > 0 && (scrollCurrX >= diffX || me._dropdown_scrollarea.ggScrollPosX >= me._dropdown_scrollarea__horScrollBg.offsetWidth - me._dropdown_scrollarea__horScrollFg.offsetWidth)) {
					me._dropdown_scrollarea.ggScrollPosX = Math.min(me._dropdown_scrollarea.ggScrollPosX, me._dropdown_scrollarea__horScrollBg.offsetWidth - me._dropdown_scrollarea__horScrollFg.offsetWidth);
					clearInterval(id);
				}
				if (diffX < 0 && (scrollCurrX <= diffX || me._dropdown_scrollarea.ggScrollPosX <= 0)) {
					me._dropdown_scrollarea.ggScrollPosX = Math.max(me._dropdown_scrollarea.ggScrollPosX, 0);
					clearInterval(id);
				}
			me._dropdown_scrollarea__horScrollFg.style.left = me._dropdown_scrollarea.ggScrollPosX + 'px';
			let percentScrolled = me._dropdown_scrollarea.ggScrollPosX / (me._dropdown_scrollarea__horScrollBg.offsetWidth - me._dropdown_scrollarea__horScrollFg.offsetWidth);
			me._dropdown_scrollarea__content.style.left = -(Math.round((me._dropdown_scrollarea.ggContentWidth * (1.0 - me._dropdown_scrollarea.ggHPercentVisible)) * percentScrolled)) + me._dropdown_scrollarea.ggContentLeftOffset + 'px';
			me._dropdown_scrollarea.ggScrollPosXPercent = (me._dropdown_scrollarea__horScrollFg.offsetLeft / me._dropdown_scrollarea__horScrollBg.offsetWidth);
			}, 10);
		}
		me._dropdown_scrollarea.ggScrollByY = function(diffY) {
			if(!me._dropdown_scrollarea.ggVertScrollVisible || diffY == 0 || me._dropdown_scrollarea.ggVPercentVisible >= 1.0) return;
			me._dropdown_scrollarea.ggScrollPosY = (me._dropdown_scrollarea__vertScrollFg.offsetTop + diffY);
			me._dropdown_scrollarea.ggScrollPosY = Math.max(me._dropdown_scrollarea.ggScrollPosY, 0);
			me._dropdown_scrollarea.ggScrollPosY = Math.min(me._dropdown_scrollarea.ggScrollPosY, me._dropdown_scrollarea__vertScrollBg.offsetHeight - me._dropdown_scrollarea__vertScrollFg.offsetHeight);
			me._dropdown_scrollarea__vertScrollFg.style.top = me._dropdown_scrollarea.ggScrollPosY + 'px';
			let percentScrolled = me._dropdown_scrollarea.ggScrollPosY / (me._dropdown_scrollarea__vertScrollBg.offsetHeight - me._dropdown_scrollarea__vertScrollFg.offsetHeight);
			me._dropdown_scrollarea__content.style.top = -(Math.round((me._dropdown_scrollarea.ggContentHeight * (1.0 - me._dropdown_scrollarea.ggVPercentVisible)) * percentScrolled)) + me._dropdown_scrollarea.ggContentTopOffset + 'px';
			me._dropdown_scrollarea.ggScrollPosYPercent = (me._dropdown_scrollarea__vertScrollFg.offsetTop / me._dropdown_scrollarea__vertScrollBg.offsetHeight);
		}
		me._dropdown_scrollarea.ggScrollByYSmooth = function(diffY) {
			if(!me._dropdown_scrollarea.ggVertScrollVisible || diffY == 0 || me._dropdown_scrollarea.ggVPercentVisible >= 1.0) return;
			var scrollPerInterval = diffY / 25;
			var scrollCurrY = 0;
			var id = setInterval(function() {
				scrollCurrY += scrollPerInterval;
				me._dropdown_scrollarea.ggScrollPosY += scrollPerInterval;
				if (diffY > 0 && (scrollCurrY >= diffY || me._dropdown_scrollarea.ggScrollPosY >= me._dropdown_scrollarea__vertScrollBg.offsetHeight - me._dropdown_scrollarea__vertScrollFg.offsetHeight)) {
					me._dropdown_scrollarea.ggScrollPosY = Math.min(me._dropdown_scrollarea.ggScrollPosY, me._dropdown_scrollarea__vertScrollBg.offsetHeight - me._dropdown_scrollarea__vertScrollFg.offsetHeight);
					clearInterval(id);
				}
				if (diffY < 0 && (scrollCurrY <= diffY || me._dropdown_scrollarea.ggScrollPosY <= 0)) {
					me._dropdown_scrollarea.ggScrollPosY = Math.max(me._dropdown_scrollarea.ggScrollPosY, 0);
					clearInterval(id);
				}
			me._dropdown_scrollarea__vertScrollFg.style.top = me._dropdown_scrollarea.ggScrollPosY + 'px';
			let percentScrolled = me._dropdown_scrollarea.ggScrollPosY / (me._dropdown_scrollarea__vertScrollBg.offsetHeight - me._dropdown_scrollarea__vertScrollFg.offsetHeight);
			me._dropdown_scrollarea__content.style.top = -(Math.round((me._dropdown_scrollarea.ggContentHeight * (1.0 - me._dropdown_scrollarea.ggVPercentVisible)) * percentScrolled)) + me._dropdown_scrollarea.ggContentTopOffset + 'px';
			me._dropdown_scrollarea.ggScrollPosYPercent = (me._dropdown_scrollarea__vertScrollFg.offsetTop / me._dropdown_scrollarea__vertScrollBg.offsetHeight);
			}, 10);
		}
		me._dropdown_scrollarea.ggScrollIntoView = function(posX, posY, width, height) {
			if (me._dropdown_scrollarea.ggHorScrollVisible) {
				if (posX < 0) {
					var diffX = Math.floor(posX * me._dropdown_scrollarea.ggHPercentVisible);
					me._dropdown_scrollarea.ggScrollByXSmooth(diffX);
				} else if (posX + width > me._dropdown_scrollarea.clientWidth - (me._dropdown_scrollarea.ggVertScrollVisible ? 15 : 0)) {
					var diffX = Math.ceil(((posX + width) - (me._dropdown_scrollarea.clientWidth - (me._dropdown_scrollarea.ggVertScrollVisible ? 15 : 0))) * me._dropdown_scrollarea.ggHPercentVisible);
					me._dropdown_scrollarea.ggScrollByXSmooth(diffX);
				}
			}
			if (me._dropdown_scrollarea.ggVertScrollVisible) {
				if (posY < 0) {
					var diffY = Math.floor(posY * me._dropdown_scrollarea.ggVPercentVisible);
					me._dropdown_scrollarea.ggScrollByYSmooth(diffY);
				} else if (posY + height > me._dropdown_scrollarea.clientHeight - (me._dropdown_scrollarea.ggHorScrollVisible ? 15 : 0)) {
					var diffY = Math.ceil(((posY + height) - (me._dropdown_scrollarea.clientHeight - (me._dropdown_scrollarea.ggHorScrollVisible ? 15 : 0))) * me._dropdown_scrollarea.ggVPercentVisible);
					me._dropdown_scrollarea.ggScrollByYSmooth(diffY);
				}
			}
		}
		els.ontouchstart = function(e) {
			e = e || window.event;
			var t = e.touches;
			me._dropdown_scrollarea.ggDragLastX = t ? t[0].clientX : e.clientX;
			me._dropdown_scrollarea.ggDragLastY = t ? t[0].clientY : e.clientY;
			me._dropdown_scrollarea__content.ontouchend = function() {
				let inertiaInterval = setInterval(function() {
					me._dropdown_scrollarea.ggDragInertiaX *= 0.65;
					me._dropdown_scrollarea.ggDragInertiaY *= 0.65;
					me._dropdown_scrollarea.ggScrollByX(me._dropdown_scrollarea.ggDragInertiaX);
					me._dropdown_scrollarea.ggScrollByY(me._dropdown_scrollarea.ggDragInertiaY);
					if (Math.abs(me._dropdown_scrollarea.ggDragInertiaX) < 1.0 && Math.abs(me._dropdown_scrollarea.ggDragInertiaY) < 1.0) {
						clearInterval(inertiaInterval);
					}
					}, 50);
				me._dropdown_scrollarea__content.ontouchend = null;
				me._dropdown_scrollarea__content.ontouchmove = null;
				me._dropdown_scrollarea__content.onpointerup = null;
				me._dropdown_scrollarea__content.onpointermove = null;
			}
		if (player.getOS() == 1 && navigator.maxTouchPoints > 0) {
			me._dropdown_scrollarea__content.onpointerup = me._dropdown_scrollarea__content.ontouchend;
		}
			me._dropdown_scrollarea__content.ontouchmove = function(e) {
				e = e || window.event;
				e.preventDefault();
				var t = e.touches;
				var diffX = ((t ? t[0].clientX : e.clientX) - me._dropdown_scrollarea.ggDragLastX) * me._dropdown_scrollarea.ggHPercentVisible;
				var diffY = ((t ? t[0].clientY : e.clientY) - me._dropdown_scrollarea.ggDragLastY) * me._dropdown_scrollarea.ggVPercentVisible;
				me._dropdown_scrollarea.ggDragInertiaX = -diffX;
				me._dropdown_scrollarea.ggDragInertiaY = -diffY;
				me._dropdown_scrollarea.ggDragLastX = t ? t[0].clientX : e.clientX;
				me._dropdown_scrollarea.ggDragLastY = t ? t[0].clientY : e.clientY;
				me._dropdown_scrollarea.ggScrollByX(-diffX);
				me._dropdown_scrollarea.ggScrollByY(-diffY);
			}
			if (player.getOS() == 1 && navigator.maxTouchPoints > 0) {
				me._dropdown_scrollarea__content.onpointermove = me._dropdown_scrollarea__content.ontouchmove;
			}
		}
		if (player.getOS() == 1 && navigator.maxTouchPoints > 0) {
			els.onpointerdown = els.ontouchstart;
		}
		elVertScrollBg = me._dropdown_scrollarea__vertScrollBg = document.createElement('div');
		el.appendChild(elVertScrollBg);
		elVertScrollBg.setAttribute('style', 'position: absolute; right: 0px; top: 0px; visibility: hidden; width: 15px; height: 78px; background-color: rgba(128,128,128,0); pointer-events: auto;');
		elVertScrollBg.className='ggskin ggskin_scrollarea_vscrollbg';
		elVertScrollFg = me._dropdown_scrollarea__vertScrollFg = document.createElement('div');
		elVertScrollBg.appendChild(elVertScrollFg);
		elVertScrollFg.setAttribute('style', 'position: absolute; left: 0px; top: 0px; visibility: hidden; width: 15px; height: 78px; background-color: rgba(0,0,0,1); pointer-events: auto;');
		elVertScrollFg.className='ggskin ggskin_scrollarea_vscrollfg';
		me._dropdown_scrollarea.ggScrollPosY = 0;
		me._dropdown_scrollarea.ggScrollPosYPercent = 0.0;
		elVertScrollFg.onmousedown = function(e) {
			if (player.getOS() == 1 && navigator.maxTouchPoints > 0) return;
			e = e || window.event;
			e.preventDefault();
			e.stopPropagation();
			me._dropdown_scrollarea.ggDragLastY = e.clientY;
			document.onmouseup = function() {
				let inertiaInterval = setInterval(function() {
					me._dropdown_scrollarea.ggDragInertiaY *= 0.65;
					me._dropdown_scrollarea.ggScrollByY(me._dropdown_scrollarea.ggDragInertiaY);
					if (Math.abs(me._dropdown_scrollarea.ggDragInertiaY) < 1.0) {
						clearInterval(inertiaInterval);
					}
					}, 50);
				document.onmouseup = null;
				document.onmousemove = null;
			}
			document.onmousemove = function(e) {
				e = e || window.event;
				e.preventDefault();
				var diffY = e.clientY - me._dropdown_scrollarea.ggDragLastY;
				me._dropdown_scrollarea.ggDragInertiaY = diffY;
				me._dropdown_scrollarea.ggDragLastY = e.clientY;
				me._dropdown_scrollarea.ggScrollByY(diffY);
			}
		}
		elVertScrollFg.ontouchstart = function(e) {
			e = e || window.event;
			e.preventDefault();
			e.stopPropagation();
			var t = e.touches;
			me._dropdown_scrollarea.ggDragLastY = t ? t[0].clientY : e.clientY;
			document.ontouchend = function() {
				let inertiaInterval = setInterval(function() {
					me._dropdown_scrollarea.ggDragInertiaY *= 0.65;
					me._dropdown_scrollarea.ggScrollByY(me._dropdown_scrollarea.ggDragInertiaY);
					if (Math.abs(me._dropdown_scrollarea.ggDragInertiaY) < 1.0) {
						clearInterval(inertiaInterval);
					}
					}, 50);
				document.ontouchend = null;
				document.ontouchmove = null;
				document.onpointerup = null;
				document.onpointermove = null;
			}
			if (player.getOS() == 1 && navigator.maxTouchPoints > 0) {
				document.onpointerup = document.ontouchend;
			}
			document.ontouchmove = function(e) {
				e = e || window.event;
				e.preventDefault();
				var t = e.touches;
				var diffY = (t ? t[0].clientY : e.clientY) - me._dropdown_scrollarea.ggDragLastY;
				me._dropdown_scrollarea.ggDragInertiaY = diffY;
				me._dropdown_scrollarea.ggDragLastY = t ? t[0].clientY : e.clientY;
				me._dropdown_scrollarea.ggScrollByY(diffY);
			}
			if (player.getOS() == 1 && navigator.maxTouchPoints > 0) {
				document.onpointermove = document.ontouchmove;
			}
		}
		if (player.getOS() == 1 && navigator.maxTouchPoints > 0) {
			elVertScrollFg.onpointerdown = elVertScrollFg.ontouchstart;
		}
		elVertScrollBg.onmousedown = function(e) {
			e = e || window.event;
			e.preventDefault();
			var diffY = me._dropdown_scrollarea.ggScrollHeight;
			if (e.offsetY < me._dropdown_scrollarea.ggScrollPosY) {
				diffY = diffY * -1;
			}
			me._dropdown_scrollarea.ggScrollByYSmooth(diffY);
		}
		elVertScrollBg.ontouchstart = function(e) {
			e = e || window.event;
			e.preventDefault();
			e.stopPropagation();
			var t = e.touches;
			var rect = me._dropdown_scrollarea__vertScrollBg.getBoundingClientRect();
			var diffY = me._dropdown_scrollarea.ggScrollHeight;
			if ((t[0].clientY - rect.top) < me._dropdown_scrollarea.ggScrollPosY) {
				diffY = diffY * -1;
			}
			me._dropdown_scrollarea.ggScrollByYSmooth(diffY);
		}
		el.addEventListener('wheel', function(e) {
			e.preventDefault();
			var wheelDelta = Math.sign(e.deltaY);
			me._dropdown_scrollarea.ggScrollByYSmooth(30 * me._dropdown_scrollarea.ggVPercentVisible * wheelDelta);
		});
		elCornerBg = me._dropdown_scrollarea__cornerBg = document.createElement('div');
		el.appendChild(elCornerBg);
		elCornerBg.setAttribute('style', 'position: absolute; right: 0px; bottom: 0px; visibility: hidden; width: 15px; height: 15px; background-color: rgba(255,255,255,1);');
		elCornerBg.className='ggskin ggskin_scrollarea_scrollcorner';
		el.ggId="Dropdown Scrollarea";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		el.ggVisible=true;
		el.className="ggskin ggskin_scrollarea ";
		el.ggType='scrollarea';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='cursor : pointer;';
		hs+='height : 78px;';
		hs+='overflow : hidden;';
		hs+='position : absolute;';
		hs+='right : 6px;';
		hs+='top : 6px;';
		hs+='visibility : inherit;';
		hs+='width : 335px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style[domTransform + 'Origin']='50% 50%';
		me._dropdown_scrollarea.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._dropdown_scrollarea.ggUpdatePosition=function (useTransition) {
			{
				var horScrollWasVisible = this.ggHorScrollVisible;
				var vertScrollWasVisible = this.ggVertScrollVisible;
				this.ggContent.style.left = '0px';
				this.ggContent.style.top = '0px';
				this.ggContentLeftOffset = 0;
				this.ggContentTopOffset = 0;
				this.ggContentWidth = 0;
				this.ggContentHeight = 0;
				var offsetWidthWithScale = this.getBoundingClientRect().width;
				var offsetHeightWithScale = this.getBoundingClientRect().height;
				var domRectContent = this.ggContent.getBoundingClientRect();
				var minX = 0;
				var minY = 0;
				var maxX = 0;
				var maxY = 0;
				var stack=[];
				stack.push(this.ggContent);
				while(stack.length>0) {
					var e=stack.pop();
					if (e!=this.ggContent && e.getBoundingClientRect && e.style['display']!='none') {
						var domRectChild = e.getBoundingClientRect();
						var diffX = domRectChild.left - domRectContent.left;
						minX = Math.min(minX, diffX);
						maxX = Math.max(maxX, diffX + domRectChild.width);
						var diffY = domRectChild.top - domRectContent.top;
						minY = Math.min(minY, diffY);
						maxY = Math.max(maxY, diffY + domRectChild.height);
					}
					if (e.hasChildNodes() && e.style['display']!='none') {
						for(var i=0;i<e.childNodes.length;i++) {
							stack.push(e.childNodes[i]);
						}
					}
				}
				if (minX < 0) this.ggContentLeftOffset = -minX;
				if (minY < 0) this.ggContentTopOffset = -minY;
				var contentWidth = maxX - minX;
				var contentHeight = maxY - minY;
			var scaleX = this.getBoundingClientRect().width / this.offsetWidth;
				this.ggContentWidth = contentWidth / scaleX;
			var scaleY = this.getBoundingClientRect().height / this.offsetHeight;
				this.ggContentHeight = contentHeight / scaleY;
				this.ggContent.style.left = this.ggContentLeftOffset + 'px';
				this.ggContent.style.top = this.ggContentTopOffset + 'px';
				this.ggContent.style.width = contentWidth + 'px';
				this.ggContent.style.height = contentHeight + 'px';
				this.ggContent.style.left = this.ggContentLeftOffset + 'px';
				this.ggContent.style.marginLeft = '0px';
				this.ggContent.style.top = -(Math.round(me._dropdown_scrollarea.ggScrollPosY / me._dropdown_scrollarea.ggVPercentVisible)) + this.ggContentTopOffset + 'px';
				this.ggContent.style.marginTop = '0px';
				if ((me._dropdown_scrollarea.ggHorScrollVisible && contentHeight > this.clientHeight - 15) || (!me._dropdown_scrollarea.ggHorScrollVisible && contentHeight > this.clientHeight)) {
					me._dropdown_scrollarea__vertScrollBg.style.visibility = 'inherit';
					me._dropdown_scrollarea__vertScrollFg.style.visibility = 'inherit';
					me._dropdown_scrollarea.ggVertScrollVisible = true;
				} else {
					me._dropdown_scrollarea__vertScrollBg.style.visibility = 'hidden';
					me._dropdown_scrollarea__vertScrollFg.style.visibility = 'hidden';
					me._dropdown_scrollarea.ggVertScrollVisible = false;
				}
				if(me._dropdown_scrollarea.ggVertScrollVisible) {
					me._dropdown_scrollarea.ggAvailableWidth = me._dropdown_scrollarea.clientWidth - 15;
					if (me._dropdown_scrollarea.ggHorScrollVisible) {
						me._dropdown_scrollarea.ggAvailableHeight = me._dropdown_scrollarea.clientHeight - 15;
						me._dropdown_scrollarea.ggAvailableHeightWithScale = me._dropdown_scrollarea.getBoundingClientRect().height - me._dropdown_scrollarea__vertScrollBg.getBoundingClientRect().width;
						me._dropdown_scrollarea__cornerBg.style.visibility = 'inherit';
					} else {
						me._dropdown_scrollarea.ggAvailableHeight = me._dropdown_scrollarea.clientHeight;
						me._dropdown_scrollarea.ggAvailableHeightWithScale = me._dropdown_scrollarea.getBoundingClientRect().height;
						me._dropdown_scrollarea__cornerBg.style.visibility = 'hidden';
					}
					me._dropdown_scrollarea__vertScrollBg.style.height = me._dropdown_scrollarea.ggAvailableHeight + 'px';
					me._dropdown_scrollarea.ggVPercentVisible = contentHeight != 0 ? me._dropdown_scrollarea.ggAvailableHeightWithScale / contentHeight : 0.0;
					if (me._dropdown_scrollarea.ggVPercentVisible > 1.0) me._dropdown_scrollarea.ggVPercentVisible = 1.0;
					me._dropdown_scrollarea.ggScrollHeight =  Math.round(me._dropdown_scrollarea__vertScrollBg.offsetHeight * me._dropdown_scrollarea.ggVPercentVisible);
					me._dropdown_scrollarea__vertScrollFg.style.height = me._dropdown_scrollarea.ggScrollHeight + 'px';
					me._dropdown_scrollarea.ggScrollPosY = me._dropdown_scrollarea.ggScrollPosYPercent * me._dropdown_scrollarea.ggAvailableHeight;
					me._dropdown_scrollarea.ggScrollPosY = Math.min(me._dropdown_scrollarea.ggScrollPosY, me._dropdown_scrollarea__vertScrollBg.offsetHeight - me._dropdown_scrollarea__vertScrollFg.offsetHeight);
					me._dropdown_scrollarea__vertScrollFg.style.top = me._dropdown_scrollarea.ggScrollPosY + 'px';
					if (me._dropdown_scrollarea.ggVPercentVisible < 1.0) {
						let percentScrolled = me._dropdown_scrollarea.ggScrollPosY / (me._dropdown_scrollarea__vertScrollBg.offsetHeight - me._dropdown_scrollarea__vertScrollFg.offsetHeight);
						me._dropdown_scrollarea__content.style.top = -(Math.round((me._dropdown_scrollarea.ggContentHeight * (1.0 - me._dropdown_scrollarea.ggVPercentVisible)) * percentScrolled)) + me._dropdown_scrollarea.ggContentTopOffset + 'px';
					}
				} else {
					me._dropdown_scrollarea.ggAvailableWidth = me._dropdown_scrollarea.clientWidth;
					me._dropdown_scrollarea.ggScrollPosY = 0;
					me._dropdown_scrollarea.ggScrollPosYPercent = 0.0;
					me._dropdown_scrollarea__content.style.top = this.ggContentTopOffset + 'px';
					me._dropdown_scrollarea__cornerBg.style.visibility = 'hidden';
				}
				if(horScrollWasVisible != me._dropdown_scrollarea.ggHorScrollVisible || vertScrollWasVisible != me._dropdown_scrollarea.ggVertScrollVisible) {
					me.updateSize(me._dropdown_scrollarea);
					me._dropdown_scrollarea.ggUpdatePosition();
				}
			}
		}
		el=me._dropdown_cloner=document.createElement('div');
		el.ggNumRepeat = 1;
		el.ggNumRows = 0;
		el.ggNumCols = 0;
		el.ggWidth = 323;
		el.ggHeight = 23;
		el.ggUpdating = false;
		el.ggFilter = [];
		el.ggInstances = [];
		me._dropdown_cloner.callChildLogicBlocks_mouseover = function(){
			if(me._dropdown_cloner.ggInstances) {
				var i;
				for(i = 0; i < me._dropdown_cloner.ggInstances.length; i++) {
					if (me._dropdown_cloner.ggInstances[i]._dropdown_menu_text && me._dropdown_cloner.ggInstances[i]._dropdown_menu_text.logicBlock_backgroundcolor) {
						me._dropdown_cloner.ggInstances[i]._dropdown_menu_text.logicBlock_backgroundcolor();
					}
				}
			}
		}
		me._dropdown_cloner.callChildLogicBlocks_active = function(){
			if(me._dropdown_cloner.ggInstances) {
				var i;
				for(i = 0; i < me._dropdown_cloner.ggInstances.length; i++) {
					if (me._dropdown_cloner.ggInstances[i]._dropdown_menu_text && me._dropdown_cloner.ggInstances[i]._dropdown_menu_text.logicBlock_backgroundcolor) {
						me._dropdown_cloner.ggInstances[i]._dropdown_menu_text.logicBlock_backgroundcolor();
					}
					if (me._dropdown_cloner.ggInstances[i]._dropdown_checkmark && me._dropdown_cloner.ggInstances[i]._dropdown_checkmark.logicBlock_alpha) {
						me._dropdown_cloner.ggInstances[i]._dropdown_checkmark.logicBlock_alpha();
					}
				}
			}
		}
		me._dropdown_cloner.callChildLogicBlocks_changevisitednodes = function(){
			if(me._dropdown_cloner.ggInstances) {
				var i;
				for(i = 0; i < me._dropdown_cloner.ggInstances.length; i++) {
					if (me._dropdown_cloner.ggInstances[i]._dropdown_checkmark && me._dropdown_cloner.ggInstances[i]._dropdown_checkmark.logicBlock_alpha) {
						me._dropdown_cloner.ggInstances[i]._dropdown_checkmark.logicBlock_alpha();
					}
				}
			}
		}
		el.ggUpdate = function(filter) {
			if(me._dropdown_cloner.ggUpdating == true) return;
			me._dropdown_cloner.ggUpdating = true;
			var el=me._dropdown_cloner;
			var curNumCols = 0;
			curNumCols = me._dropdown_cloner.ggNumRepeat;
			if (curNumCols < 1) curNumCols = 1;
			if (typeof filter=='object') {
				el.ggFilter = filter;
			} else {
				filter = el.ggFilter;
			};
			if (me.ggTag) filter.push(me.ggTag);
			filter=filter.sort();
			if ((el.ggNumCols == curNumCols) && (el.ggInstances.length > 0) && (filter.length === el.ggCurrentFilter.length) && (filter.every(function(value, index) { return value === el.ggCurrentFilter[index] }) )) {
				me._dropdown_cloner.ggUpdating = false;
				return;
			} else {
				el.ggNumRows = 1;
				el.ggNumCols = curNumCols;
			}
			el.ggCurrentFilter = filter;
			el.ggInstances = [];
			if (el.hasChildNodes() == true) {
				while (el.firstChild) {
					el.removeChild(el.firstChild);
				}
			}
			var tourNodes = player.getNodeIds();
			var row = 0;
			var column = 0;
			var currentIndex = 0;
			for (var i=0; i < tourNodes.length; i++) {
				var nodeId = tourNodes[i];
				var passed = true;
				var nodeData = player.getNodeUserdata(nodeId);
				if (filter.length > 0) {
					for (var j=0; j < filter.length; j++) {
						if (nodeData['tags'].indexOf(filter[j]) == -1) passed = false;
					}
				}
				if (passed) {
				var parameter={};
				parameter.top=(row * me._dropdown_cloner.ggHeight) + 'px';
				parameter.left=(column * me._dropdown_cloner.ggWidth) + 'px';
				parameter.width=me._dropdown_cloner.ggWidth + 'px';
				parameter.height=me._dropdown_cloner.ggHeight + 'px';
				parameter.index=currentIndex;
				parameter.title=nodeData['title'];
				var inst = new SkinCloner_dropdown_cloner_Class(nodeId, me, el, parameter);
				currentIndex++;
				el.ggInstances.push(inst);
				el.appendChild(inst.__div);
				inst.__div.ggObj=inst;
				skin.updateSize(inst.__div);
				column++;
				if (column >= el.ggNumCols) {
					column = 0;
					row++;
					el.ggNumRows++;
				}
				}
			}
			me._dropdown_cloner.callChildLogicBlocks_mouseover();
			me._dropdown_cloner.callChildLogicBlocks_active();
			me._dropdown_cloner.callChildLogicBlocks_changevisitednodes();
			me._dropdown_cloner.ggUpdating = false;
			player.triggerEvent('clonerchanged');
			if (me._dropdown_cloner.parentNode.classList.contains('ggskin_subelement') && me._dropdown_cloner.parentNode.parentNode.classList.contains('ggskin_scrollarea')) me._dropdown_cloner.parentNode.parentNode.ggUpdatePosition();
		}
		el.ggFilter = [];
		el.ggId="Dropdown Cloner";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		el.ggVisible=true;
		el.className="ggskin ggskin_cloner ";
		el.ggType='cloner';
		hs ='';
		hs+='height : 23px;';
		hs+='left : 0px;';
		hs+='overflow : visible;';
		hs+='position : absolute;';
		hs+='top : 0px;';
		hs+='visibility : inherit;';
		hs+='width : 323px;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style[domTransform + 'Origin']='50% 50%';
		me._dropdown_cloner.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._dropdown_cloner.ggUpdateConditionNodeChange=function () {
			var cnode=player.getCurrentNode();
			for(var i=0; i<me._dropdown_cloner.childNodes.length; i++) {
				var child=me._dropdown_cloner.childNodes[i];
				if (child.ggObj && child.ggObj.ggNodeId==cnode) {
			        var childOffX = child.offsetLeft;
			        var childOffY = child.offsetTop;
					var p = child.parentElement;
			        while (p != null && p!==this.divSkin) {
						if (p.ggType && p.ggType == 'scrollarea') {
							p.ggScrollIntoView(childOffX, childOffY, child.clientWidth, child.clientHeight);
						}
						childOffX += p.offsetLeft;
						childOffY += p.offsetTop;
						p = p.parentElement;
					}
				}
			}
		}
		me._dropdown_cloner.ggUpdatePosition=function (useTransition) {
				me._dropdown_cloner.ggUpdate();
		}
		me._dropdown_cloner.ggNodeChange=function () {
			me._dropdown_cloner.ggUpdateConditionNodeChange();
		}
		me._dropdown_scrollarea__content.appendChild(me._dropdown_cloner);
		me._dropdown_background.appendChild(me._dropdown_scrollarea);
		me._dropdown_menu.appendChild(me._dropdown_background);
		el=me._dropdown_menu_title_background=document.createElement('div');
		el.ggId="Dropdown Menu Title Background";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #000000;';
		hs+='border : 0px solid #ffffff;';
		hs+='cursor : pointer;';
		hs+='height : 20px;';
		hs+='left : -27px;';
		hs+='position : absolute;';
		hs+='top : 0px;';
		hs+='visibility : inherit;';
		hs+='width : 217px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style[domTransform + 'Origin']='50% 50%';
		me._dropdown_menu_title_background.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._dropdown_menu_title_background.logicBlock_backgroundcolor = function() {
			var newLogicStateBackgroundColor;
			if (
				((me.elementMouseOver['dropdown_menu_title_background'] == true))
			)
			{
				newLogicStateBackgroundColor = 0;
			}
			else {
				newLogicStateBackgroundColor = -1;
			}
			if (me._dropdown_menu_title_background.ggCurrentLogicStateBackgroundColor != newLogicStateBackgroundColor) {
				me._dropdown_menu_title_background.ggCurrentLogicStateBackgroundColor = newLogicStateBackgroundColor;
				me._dropdown_menu_title_background.style[domTransition]='background-color 0s';
				if (me._dropdown_menu_title_background.ggCurrentLogicStateBackgroundColor == 0) {
					me._dropdown_menu_title_background.style.backgroundColor="rgba(68,68,68,1)";
				}
				else {
					me._dropdown_menu_title_background.style.backgroundColor="rgba(0,0,0,1)";
				}
			}
		}
		me._dropdown_menu_title_background.onclick=function (e) {
			me._dropdown_background.ggVisible = !me._dropdown_background.ggVisible;
			var flag=me._dropdown_background.ggVisible;
			me._dropdown_background.style[domTransition]='none';
			me._dropdown_background.style.visibility=((flag)&&(Number(me._dropdown_background.style.opacity)>0||!me._dropdown_background.style.opacity))?'inherit':'hidden';
			me._dropdown_open.ggVisible = !me._dropdown_open.ggVisible;
			var flag=me._dropdown_open.ggVisible;
			me._dropdown_open.style[domTransition]='none';
			me._dropdown_open.style.visibility=((flag)&&(Number(me._dropdown_open.style.opacity)>0||!me._dropdown_open.style.opacity))?'inherit':'hidden';
			me._dropdown_close.ggVisible = !me._dropdown_close.ggVisible;
			var flag=me._dropdown_close.ggVisible;
			me._dropdown_close.style[domTransition]='none';
			me._dropdown_close.style.visibility=((flag)&&(Number(me._dropdown_close.style.opacity)>0||!me._dropdown_close.style.opacity))?'inherit':'hidden';
		}
		me._dropdown_menu_title_background.onmouseover=function (e) {
			me.elementMouseOver['dropdown_menu_title_background']=true;
			me._dropdown_menu_title_background.logicBlock_backgroundcolor();
		}
		me._dropdown_menu_title_background.onmouseout=function (e) {
			me.elementMouseOver['dropdown_menu_title_background']=false;
			me._dropdown_menu_title_background.logicBlock_backgroundcolor();
		}
		me._dropdown_menu_title_background.ontouchend=function (e) {
			me.elementMouseOver['dropdown_menu_title_background']=false;
			me._dropdown_menu_title_background.logicBlock_backgroundcolor();
		}
		me._dropdown_menu_title_background.ggUpdatePosition=function (useTransition) {
		}
		el=me._dropdown_menu_title=document.createElement('div');
		els=me._dropdown_menu_title__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Dropdown Menu Title";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='height : 20px;';
		hs+='left : 6px;';
		hs+='position : absolute;';
		hs+='top : 1px;';
		hs+='visibility : inherit;';
		hs+='width : 162px;';
		hs+='pointer-events:none;';
		hs+='font-weight: bold;';
		el.setAttribute('style',hs);
		el.style[domTransform + 'Origin']='50% 50%';
		hs ='position:absolute;';
		hs += 'box-sizing: border-box;';
		hs+='cursor: default;';
		hs+='left: 0px;';
		hs+='top:  0px;';
		hs+='width: 162px;';
		hs+='height: 20px;';
		hs+='pointer-events: none;';
		hs+='border: 0px solid #000000;';
		hs+='border-radius: 5px;';
		hs+=cssPrefix + 'border-radius: 5px;';
		hs+='color: rgba(255,255,255,1);';
		hs+='font-size: 12px;';
		hs+='font-weight: bold;';
		hs+='text-align: left;';
		hs+='white-space: nowrap;';
		hs+='padding: 1px 4px 1px 4px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._dropdown_menu_title.ggUpdateText=function() {
			var hs=me.ggUserdata.title;
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._dropdown_menu_title.ggUpdateText();
		player.addListener('changenode', function() {
			me._dropdown_menu_title.ggUpdateText();
		});
		el.appendChild(els);
		me._dropdown_menu_title.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._dropdown_menu_title.ggUpdatePosition=function (useTransition) {
		}
		me._dropdown_menu_title_background.appendChild(me._dropdown_menu_title);
		el=me._dropdown_open=document.createElement('div');
		els=me._dropdown_open__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0nMS4wJyBlbmNvZGluZz0ndXRmLTgnPz4KPCFET0NUWVBFIHN2ZyBQVUJMSUMgJy0vL1czQy8vRFREIFNWRyAxLjEvL0VOJyAnaHR0cDovL3d3dy53My5vcmcvR3JhcGhpY3MvU1ZHLzEuMS9EVEQvc3ZnMTEuZHRkJz4KPCEtLSBHZW5lcmF0b3I6IEFkb2JlIElsbHVzdHJhdG9yIDE1LjAuMiwgU1ZHIEV4cG9ydCBQbHVnLUluIC4gU1ZHIFZlcnNpb246IDYuMDAgQnVpbGQgMCkgIC0tPgo8c3ZnIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgdmVyc2lvbj0iMS4xIiBpZD0iTGF5ZXJfMSIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveG'+
			'xpbmsiIGVuYWJsZS1iYWNrZ3JvdW5kPSJuZXcgMCAwIDIwIDIwIiB4bWw6c3BhY2U9InByZXNlcnZlIiB5PSIwcHgiIHZpZXdCb3g9IjAgMCAyMCAyMCIgaGVpZ2h0PSIyMHB4IiB3aWR0aD0iMjBweCIgeD0iMHB4Ij4KIDxwb2x5Z29uIHBvaW50cz0iMCwwIDEwLDIwIDIwLDAgIiBmaWxsLW9wYWNpdHk9IjEiIGZpbGw9IiNmZmZmZmYiLz4KPC9zdmc+Cg==';
		me._dropdown_open__img.setAttribute('src',hs);
		els.setAttribute('style','position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;');
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Dropdown Open";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 10px;';
		hs+='left : 175px;';
		hs+='position : absolute;';
		hs+='top : 5px;';
		hs+='visibility : inherit;';
		hs+='width : 10px;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style[domTransform + 'Origin']='50% 50%';
		me._dropdown_open.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._dropdown_open.ggUpdatePosition=function (useTransition) {
		}
		me._dropdown_menu_title_background.appendChild(me._dropdown_open);
		el=me._dropdown_close=document.createElement('div');
		els=me._dropdown_close__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0nMS4wJyBlbmNvZGluZz0ndXRmLTgnPz4KPCFET0NUWVBFIHN2ZyBQVUJMSUMgJy0vL1czQy8vRFREIFNWRyAxLjEvL0VOJyAnaHR0cDovL3d3dy53My5vcmcvR3JhcGhpY3MvU1ZHLzEuMS9EVEQvc3ZnMTEuZHRkJz4KPCEtLSBHZW5lcmF0b3I6IEFkb2JlIElsbHVzdHJhdG9yIDE1LjAuMiwgU1ZHIEV4cG9ydCBQbHVnLUluIC4gU1ZHIFZlcnNpb246IDYuMDAgQnVpbGQgMCkgIC0tPgo8c3ZnIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgdmVyc2lvbj0iMS4xIiBpZD0iTGF5ZXJfMSIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveG'+
			'xpbmsiIGVuYWJsZS1iYWNrZ3JvdW5kPSJuZXcgMCAwIDIwIDIwIiB4bWw6c3BhY2U9InByZXNlcnZlIiB5PSIwcHgiIHZpZXdCb3g9IjAgMCAyMCAyMCIgaGVpZ2h0PSIyMHB4IiB3aWR0aD0iMjBweCIgeD0iMHB4Ij4KIDxwb2x5Z29uIHBvaW50cz0iMjAsMjAgMTAsMCAwLDIwICIgZmlsbC1vcGFjaXR5PSIxIiBmaWxsPSIjZmZmZmZmIi8+Cjwvc3ZnPgo=';
		me._dropdown_close__img.setAttribute('src',hs);
		els.setAttribute('style','position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;');
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Dropdown Close";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		el.ggVisible=false;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 10px;';
		hs+='left : 175px;';
		hs+='position : absolute;';
		hs+='top : 5px;';
		hs+='visibility : hidden;';
		hs+='width : 10px;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style[domTransform + 'Origin']='50% 50%';
		me._dropdown_close.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._dropdown_close.ggUpdatePosition=function (useTransition) {
		}
		me._dropdown_menu_title_background.appendChild(me._dropdown_close);
		me._dropdown_menu.appendChild(me._dropdown_menu_title_background);
		me.divSkin.appendChild(me._dropdown_menu);
		el=me._text_=document.createElement('div');
		els=me._text___text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Text -\u043f\u043e\u0434\u0440\u043e\u0431\u043d\u0435\u0435";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='bottom : 4px;';
		hs+='height : 25px;';
		hs+='left : 7px;';
		hs+='position : absolute;';
		hs+='visibility : inherit;';
		hs+='width : 147px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style[domTransform + 'Origin']='50% 50%';
		hs ='position:absolute;';
		hs += 'box-sizing: border-box;';
		hs+='cursor: default;';
		hs+='left: 0px;';
		hs+='bottom:  0px;';
		hs+='width: 149px;';
		hs+='height: 27px;';
		hs+='background: #ffffff;';
		hs+='border: 1px solid #000000;';
		hs+='color: #000000;';
		hs+='text-align: left;';
		hs+='white-space: nowrap;';
		hs+='padding: 0px 1px 0px 1px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		els.innerHTML="<font size=\"4\"  ><b><i><u>\u041d\u0430\u0447\u0430\u0442\u044c 3D \u0442\u0443\u0440<\/i><\/b><\/font>";
		el.appendChild(els);
		me._text_.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._text_.ggUpdatePosition=function (useTransition) {
		}
		me.divSkin.appendChild(me._text_);
		player.addListener('sizechanged', function() {
			me.updateSize(me.divSkin);
		});
		player.addListener('configloaded', function() {
			me._dropdown_cloner.ggUpdate();
		});
		player.addListener('imagesready', function() {
			if (player.transitionsDisabled) {
				me._loader.style[domTransition]='none';
			} else {
				me._loader.style[domTransition]='all 500ms ease-out 0ms';
			}
			me._loader.style.opacity='0';
			me._loader.style.visibility='hidden';
			me._dropdown_scrollarea.ggUpdatePosition();
		});
	};
	this.hotspotProxyClick=function(id, url) {
	}
	this.hotspotProxyDoubleClick=function(id, url) {
	}
	me.hotspotProxyOver=function(id, url) {
	}
	me.hotspotProxyOut=function(id, url) {
	}
	player.addListener('changenode', function() {
		me.ggUserdata=player.userdata;
	});
	me.skinTimerEvent=function() {
		me.ggCurrentTime=new Date().getTime();
		var hs='';
		if (me._bar.ggParameter) {
			hs+=parameterToTransform(me._bar.ggParameter) + ' ';
		}
		hs+='scale(' + (1 * player.getPercentLoaded() + 0) + ',1.0) ';
		me._bar.style[domTransform]=hs;
		var hs='';
		if (me._tip.ggParameter) {
			hs+=parameterToTransform(me._tip.ggParameter) + ' ';
		}
		hs+='translate(' + (168 * player.getPercentLoaded() + 0) + 'px,0px) ';
		me._tip.style[domTransform]=hs;
	};
	player.addListener('timer', me.skinTimerEvent);
	function SkinCloner_dropdown_cloner_Class(nodeId, parentScope,ggParent,parameter) {
		var me=this;
		var hs='';
		me.parentScope=parentScope;
		me.ggParent=ggParent;
		me.findElements=skin.findElements;
		me.ggIndex=parameter.index;
		me.ggNodeId=nodeId;
		me.ggTitle=parameter.title;
		me.ggUserdata=skin.player.getNodeUserdata(me.ggNodeId);
		me.elementMouseDown={};
		me.elementMouseOver={};
		me.__div=document.createElement('div');
		me.__div.setAttribute('style','position: absolute;width: 323px; height: 23px; visibility: inherit; overflow: visible;');
		me.__div.style.left=parameter.left;
		me.__div.style.top=parameter.top;
		me.__div.style.width=parameter.width;
		me.__div.style.height=parameter.height;
		me.__div.ggIsActive = function() {
			return player.getCurrentNode()==me.ggNodeId;
		}
		me.__div.ggElementNodeId=function() {
			return me.ggNodeId;
		}
		el=me._dropdown_menu_text=document.createElement('div');
		els=me._dropdown_menu_text__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="Dropdown Menu Text";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='cursor : pointer;';
		hs+='height : 21px;';
		hs+='left : 21px;';
		hs+='position : absolute;';
		hs+='top : -1px;';
		hs+='visibility : inherit;';
		hs+='width : 300px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style[domTransform + 'Origin']='50% 50%';
		hs ='position:absolute;';
		hs += 'box-sizing: border-box;';
		hs+='left: 0px;';
		hs+='top:  0px;';
		hs+='width: 300px;';
		hs+='height: 21px;';
		hs+='background: #444444;';
		hs+='background: rgba(68,68,68,0.784314);';
		hs+='border: 0px solid #848484;';
		hs+='color: rgba(255,255,255,1);';
		hs+='text-align: center;';
		hs+='white-space: nowrap;';
		hs+='padding: 2px 3px 2px 3px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		els.innerHTML=me.ggUserdata.title;
		el.appendChild(els);
		me._dropdown_menu_text.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._dropdown_menu_text.logicBlock_backgroundcolor = function() {
			var newLogicStateBackgroundColor;
			if (
				((me.elementMouseOver['dropdown_menu_text'] == true))
			)
			{
				newLogicStateBackgroundColor = 0;
			}
			else if (
				((me._dropdown_menu_text.ggIsActive() == true))
			)
			{
				newLogicStateBackgroundColor = 1;
			}
			else {
				newLogicStateBackgroundColor = -1;
			}
			if (me._dropdown_menu_text.ggCurrentLogicStateBackgroundColor != newLogicStateBackgroundColor) {
				me._dropdown_menu_text.ggCurrentLogicStateBackgroundColor = newLogicStateBackgroundColor;
				me._dropdown_menu_text__text.style[domTransition]='background-color 0s';
				if (me._dropdown_menu_text.ggCurrentLogicStateBackgroundColor == 0) {
					me._dropdown_menu_text__text.style.backgroundColor="rgba(0,0,0,1)";
				}
				else if (me._dropdown_menu_text.ggCurrentLogicStateBackgroundColor == 1) {
					me._dropdown_menu_text__text.style.backgroundColor="rgba(0,0,0,1)";
				}
				else {
					me._dropdown_menu_text__text.style.backgroundColor="rgba(68,68,68,0.784314)";
				}
			}
		}
		me._dropdown_menu_text.onclick=function (e) {
			if (
				(
					((me._dropdown_menu_text.ggIsActive() == false))
				)
			) {
				player.openNext("{"+me.ggNodeId+"}",player.hotspot.target);
			}
			skin._dropdown_menu_title_background.onclick.call(skin._dropdown_menu_title_background);
		}
		me._dropdown_menu_text.onmouseover=function (e) {
			me.elementMouseOver['dropdown_menu_text']=true;
			me._dropdown_menu_text.logicBlock_backgroundcolor();
		}
		me._dropdown_menu_text.onmouseout=function (e) {
			if (e && e.toElement) {
				var current = e.toElement;
				while (current = current.parentNode) {
				if (current == me._dropdown_menu_text__text)
					return;
				}
			}
			me.elementMouseOver['dropdown_menu_text']=false;
			me._dropdown_menu_text.logicBlock_backgroundcolor();
		}
		me._dropdown_menu_text.ontouchend=function (e) {
			me.elementMouseOver['dropdown_menu_text']=false;
			me._dropdown_menu_text.logicBlock_backgroundcolor();
		}
		me._dropdown_menu_text.ggUpdatePosition=function (useTransition) {
		}
		me.__div.appendChild(me._dropdown_menu_text);
		el=me._dropdown_checkmark=document.createElement('div');
		els=me._dropdown_checkmark__img=document.createElement('img');
		els.className='ggskin ggskin_svg';
		hs='data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0nMS4wJyBlbmNvZGluZz0ndXRmLTgnPz4KPCEtLSBHZW5lcmF0b3I6IEFkb2JlIElsbHVzdHJhdG9yIDE5LjEuMCwgU1ZHIEV4cG9ydCBQbHVnLUluIC4gU1ZHIFZlcnNpb246IDYuMDAgQnVpbGQgMCkgIC0tPgo8c3ZnIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgdmVyc2lvbj0iMS4xIiBpZD0iTGF5ZXJfMSIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHhtbDpzcGFjZT0icHJlc2VydmUiIHk9IjBweCIgdmlld0JveD0iLTI0MCAzMzIgMTMwIDEzMCIgc3R5bGU9ImVuYWJsZS1iYWNrZ3JvdW5kOm5ldyAtMjQwIDMzMi'+
			'AxMzAgMTMwOyIgeD0iMHB4Ij4KIDxzdHlsZSB0eXBlPSJ0ZXh0L2NzcyI+JiN4ZDsKCS5zdDB7ZmlsbDojMDAwMDAwO30mI3hkOwoJLnN0MXtmaWxsOiNGRkZGRkY7fSYjeGQ7Cjwvc3R5bGU+CiA8ZyBpZD0iTGF5ZXJfMV8xXyIvPgogPGcgaWQ9IkxheWVyXzIiPgogIDxwYXRoIGNsYXNzPSJzdDAiIGQ9Ik0tMTIyLjEsMzQxLjVoLTEwNS44Yy0xLjQsMC0yLjYsMS4xLTIuNiwyLjZ2MTA1LjhjMCwxLjQsMS4xLDIuNiwyLjYsMi42aDEwNS44YzEuNCwwLDIuNi0xLjEsMi42LTIuNlYzNDQuMSYjeGQ7JiN4YTsmI3g5OyYjeDk7Qy0xMTkuNiwzNDIuNy0xMjAuNywzNDEuNS0xMjIuMSwzNDEuNXog'+
			'TS0xMzIuOCwzODEuN2wtNTAuOCw1MC44Yy0wLjMsMC4zLTAuOCwwLjUtMS4yLDAuNWMtMC41LDAtMC45LTAuMS0xLjMtMC41bC0zMS43LTMxLjgmI3hkOyYjeGE7JiN4OTsmI3g5O2MtMC43LTAuNy0wLjctMS43LDAtMi40bDEyLjUtMTIuNWMwLjctMC43LDEuNy0wLjcsMi40LDBsMTgsMThsMzcuMS0zNy4xYzAuNy0wLjcsMS43LTAuNywyLjQsMGwxMi41LDEyLjUmI3hkOyYjeGE7JiN4OTsmI3g5O0MtMTMyLjEsMzc5LjktMTMyLjEsMzgxLTEzMi44LDM4MS43eiIvPgogIDxwYXRoIGNsYXNzPSJzdDEiIGQ9Ik0tMTQ3LjcsMzY2LjhsLTM3LjEsMzcuMWwtMTgtMThjLTAuNy0wLjctMS43LTAuNy'+
			'0yLjQsMGwtMTIuNSwxMi41Yy0wLjcsMC43LTAuNywxLjcsMCwyLjRsMzEuNywzMS44JiN4ZDsmI3hhOyYjeDk7JiN4OTtjMC4zLDAuMywwLjgsMC41LDEuMywwLjVjMC40LDAsMC45LTAuMiwxLjItMC41bDUwLjgtNTAuOWMwLjctMC43LDAuNy0xLjcsMC0yLjRsLTEyLjUtMTIuNUMtMTQ1LjksMzY2LjEtMTQ3LDM2Ni4xLTE0Ny43LDM2Ni44eiIvPgogPC9nPgo8L3N2Zz4K';
		me._dropdown_checkmark__img.setAttribute('src',hs);
		els.setAttribute('style','position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;');
		els['ondragstart']=function() { return false; };
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Dropdown Checkmark";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1 };
		el.ggVisible=true;
		el.className="ggskin ggskin_svg ";
		el.ggType='svg';
		hs ='';
		hs+='height : 20px;';
		hs+='left : 1px;';
		hs+='opacity : 0;';
		hs+='position : absolute;';
		hs+='top : 0px;';
		hs+='visibility : hidden;';
		hs+='width : 20px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style[domTransform + 'Origin']='50% 50%';
		me._dropdown_checkmark.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._dropdown_checkmark.logicBlock_alpha = function() {
			var newLogicStateAlpha;
			if (
				((player.nodeVisited(me._dropdown_checkmark.ggElementNodeId()) == true)) || 
				((me._dropdown_checkmark.ggIsActive() == true))
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._dropdown_checkmark.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._dropdown_checkmark.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._dropdown_checkmark.style[domTransition]='opacity 0s';
				if (me._dropdown_checkmark.ggCurrentLogicStateAlpha == 0) {
					me._dropdown_checkmark.style.visibility=me._dropdown_checkmark.ggVisible?'inherit':'hidden';
					me._dropdown_checkmark.style.opacity=1;
				}
				else {
					me._dropdown_checkmark.style.visibility="hidden";
					me._dropdown_checkmark.style.opacity=0;
				}
			}
		}
		me._dropdown_checkmark.ggUpdatePosition=function (useTransition) {
		}
		me.__div.appendChild(me._dropdown_checkmark);
	};
	me.addSkin();
	var style = document.createElement('style');
	style.type = 'text/css';
	style.appendChild(document.createTextNode('.ggskin { font-family: Verdana, Arial, Helvetica, sans-serif; font-size: 14px;}'));
	document.head.appendChild(style);
	player.addListener('mouseover', function(args) { me._dropdown_cloner.callChildLogicBlocks_mouseover(); });
	player.addListener('changenode', function(args) { me._dropdown_cloner.callChildLogicBlocks_active(); });
	player.addListener('changevisitednodes', function(args) { me._dropdown_cloner.callChildLogicBlocks_changevisitednodes(); });
	me.skinTimerEvent();
};