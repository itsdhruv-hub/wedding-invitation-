(function(){'use strict';document['documentElement']['classList']['add']('js');var a=8.2,b=document['querySelector']('.intro'),c=b['querySelector']('.film'),d=b['querySelector']('.film__video'),e=b['querySelector']('.film__skip'),f=document['querySelector']('.music'),g=document['querySelector']('.music-toggle'),h=window['matchMedia']('(prefers-reduced-motion:\x20reduce)')['matches'],i=navigator['connection'],j=!!i&&(i['saveData']||/2g|3g/['test'](i['effectiveType']));function k(){if(f['readyState']>=1&&f['currentTime']<20)try{f['currentTime']=20;}catch(e){}var bW=f['play']();if(bW)bW['catch'](function(){});}f['addEventListener']('loadedmetadata',function(){if(f['currentTime']<20)f['currentTime']=20;});f['addEventListener']('timeupdate',function(){if(f['currentTime']<20||f['currentTime']>=54)f['currentTime']=20;});var l=![];function m(){if(j)l=!![];else k();}function n(bW){var bX=d['buffered'];if(l&&(bW||bX['length']&&bX['end'](bX['length']-0x1)>=d['duration']-0.25)){l=![];if(document['hidden'])p=!![];else k();}}d['addEventListener']('progress',function(){n();});function o(bW){g['classList']['toggle']('is-muted',!bW),g['setAttribute']('aria-pressed',String(bW)),g['setAttribute']('aria-label',bW?'Turn\x20music\x20off':'Turn\x20music\x20on');}f['addEventListener']('play',function(){o(!![]);}),f['addEventListener']('pause',function(){o(![]);});var userMuted=false;
g['classList']['add']('is-shown');
g['addEventListener']('click',function(){l=![];if(f['paused']){userMuted=false;k();}else{userMuted=true;f['pause']();}});
(function(){
  var evts=['touchend','mouseup','pointerup','click','keydown'];
  function cleanup(){
    evts.forEach(function(evt){
      document['removeEventListener'](evt,onFirstGesture,true);
    });
  }
  function tryAutoPlay(){
    if(userMuted||!f['paused']) return;
    if(f['readyState']>=1&&f['currentTime']<20) try{f['currentTime']=20;}catch(err){}
    var p0=f['play']();
    if(p0&&p0['then']){
      p0['then'](function(){cleanup();})['catch'](function(){});
    }
  }
  tryAutoPlay();
  function onFirstGesture(ev){
    if(ev&&ev.target&&ev.target.closest&&ev.target.closest('.music-toggle')) return;
    tryAutoPlay();
  }
  evts.forEach(function(evt){
    document['addEventListener'](evt,onFirstGesture,{capture:true,passive:true});
  });
})();var p=![];document['addEventListener']('visibilitychange',function(){if(document['hidden'])p=!f['paused'],f['pause']();else p&&(p=![],k());}),window['addEventListener']('pagehide',function(){f['pause']();}),history['scrollRestoration']='manual',window['scrollTo'](0x0,0x0),document['body']['style']['overflow']='hidden';function q(){b['classList']['add']('is-named');}function r(bW){b['classList']['add']('is-ended'),g['classList']['add']('is-shown'),document['body']['style']['overflow']='',Promise['resolve'](bW)['then'](function(){n(!![]),H(),bV();});}function s(){return j&&d['dataset']['lite']&&d['canPlayType']('video/webm;\x20codecs=\x22vp9\x22')?d['dataset']['lite']:d['dataset']['src'];}function t(){if(!d['hasAttribute']('src'))d['src']=s();if(d['readyState']>=0x1)d['currentTime']=d['duration'];else d['addEventListener']('loadedmetadata',function(){d['currentTime']=d['duration'];},{'once':!![]});}var u=null;function v(){return!u&&(u=D('img','film__end'),u['alt']='',u['setAttribute']('aria-hidden','true'),u['src']=d['dataset']['end']),u['decode']?u['decode']():Promise['resolve']();}function w(){d['after'](u),d['hidden']=!![],d['removeAttribute']('src'),d['load']();}function x(){b['classList']['add']('is-open'),d['pause'](),d['preload']='metadata',r(v()['then'](w,t)['then'](q));}function y(){if(b['classList']['contains']('is-open'))return;b['classList']['add']('is-open'),m(),n();var bW=d['play']();if(bW)bW['catch'](x);}var isMob=window['matchMedia']('(max-width:767px)')['matches']&&!!d['dataset']['mobileSrc'];
if(isMob){
  b['classList']['add']('is-mobile','is-open');
  d['removeAttribute']('poster');
  d['autoplay']=true;
  d['muted']=true;
  d['playsInline']=true;
  d['src']=d['dataset']['mobileSrc'];
  d['addEventListener']('ended',function(){r();});
  d['addEventListener']('error',function(){r();});
  var mp=d['play']();
  if(mp) mp['catch'](function(){
    var kick=function(){d['play']()['catch'](function(){});m();};
    b['addEventListener']('touchstart',kick,{once:true,passive:true});
    b['addEventListener']('click',kick,{once:true});
  });
  b['addEventListener']('touchstart',function(){if(f['paused'])m();},{once:true,passive:true});
}else{
  d['addEventListener']('ended',function(){q();r();});
  d['addEventListener']('error',r);
  if(h){t();q();r();}else{
    d['src']=s();
    c['addEventListener']('click',y);
    e['addEventListener']('click',function(){b['classList']['add']('is-open');d['pause']();t();q();r();m();});
  }
}var z=document['querySelector']('.tale'),A=z['querySelector']('.tale__story'),B=JSON['parse'](z['querySelector']('.book-config')['textContent']),C=B['images']||'';function D(bW,bX,bY){var bZ=document['createElement'](bW);if(bX)bZ['className']=bX;if(bY)bZ['textContent']=bY;return bZ;}function E(bW,bX){var bY=document['createElementNS']('http://www.w3.org/2000/svg',bW);return Object['keys'](bX)['forEach'](function(bZ){bY['setAttribute'](bZ,bX[bZ]);}),bY;}function F(bW,bX){var bY=E('svg',{'aria-hidden':'true'});if(bX)bY['setAttribute']('class',bX);return bY['appendChild'](E('use',{'href':'#'+bW})),bY;}var G=[];function H(){G['splice'](0x0)['forEach'](function(bW){bW[0x0]['src']=bW[0x1];});}function I(bW,bX){var bY=D('img',bX);return bY['alt']='',bY['loading']='lazy',bY['decoding']='async',G['push']([bY,/^(https?:|\.\/)/['test'](bW)?bW:C+bW]),bY;}function J(bW,bX){var bY=D('div',bW);return bX['filter'](Boolean)['forEach'](function(bZ,c0){bZ['style']['setProperty']('--i',c0),bY['appendChild'](bZ);}),bY;}function K(bW,bX){var bY=D('div','page\x20page--event\x20page--'+bX),bZ=D('div','page__art'),c0=D('a','page__map');return bZ['appendChild'](I(bW['image'])),c0['href']=bW['mapUrl'],c0['target']='_blank',c0['rel']='noopener',c0['append'](F('pin'),'View\x20on\x20Map'),bY['append'](bZ,J('page__text',[D('h3','page__name',bW['name']),F('flourish','page__rule'),D('p','page__when',[bW['date'],bW['time']]['filter'](Boolean)['join']('\x20·\x20')),D('p','page__venue',bW['venue']),bW['note']&&D('p','page__note',bW['note']),bW['mapUrl']&&c0])),bY;}function L(bW,bX){var bY=bX%0x2?'left':'right',bZ=D('article','ebook\x20ebook--'+bY+'\x20reveal'),c0=D('div','ebook__book'),c1=D('div','ebook__block'),c2=D('div','ebook__cover'),c3=D('div','ebook__face\x20ebook__face--front'),c4=D('div','ebook__face\x20ebook__face--back'),c5=D('div','ebook__lining'),c6=K(bW,bY==='left'?'right':'left');bZ['setAttribute']('aria-label','Chapter\x20'+bX+':\x20'+bW['name']),c2['setAttribute']('aria-hidden','true'),c3['append'](D('div','ebook__art'),J('ebook__title',[D('p','ebook__title-chapter','Chapter\x20'+bX),D('p','ebook__title-name',bW['name'])])),c5['appendChild'](J('lining__plate',[D('p','lining__initials','Chapter\x20'+bX),F('flourish','page__rule'),D('p','lining__title',bW['name'])])),c4['appendChild'](c5);var c7=[c3,c4]['map'](function(c9){var ca=D('span','ebook__shade'),cb=D('span','ebook__shine');return ca['appendChild'](cb),c9['appendChild'](ca),{'shade':ca,'shine':cb};}),c8=D('div','ebook__floor');return c2['append'](c3,c4),c1['appendChild'](c6),c0['append'](c8,c1,c2),bZ['append'](D('div','ebook__petals'),c0),{'node':bZ,'body':c0,'floor':c8,'cover':c2,'page':c6,'front':c7[0x0],'back':c7[0x1],'petals':bZ['firstChild'],'dir':bY==='left'?0x1:-0x1};}var M='M20\x200C29\x2020\x2011\x2038\x2020\x2056S30\x2094\x2020\x20112\x2013\x20136\x2020\x20150',N=[[0.24,'M22\x2034c7-6\x2013-5\x2016-2-5\x204-10\x205-16\x202Z'],[0.5,'M18\x2074c-7-6-13-5-16-2\x205\x204\x2010\x205\x2016\x202Z'],[0.76,'M22\x20112c7-6\x2013-5\x2016-2-5\x204-10\x205-16\x202Z']];function O(bW){var bX=D('div','tale__link'),bY=E('svg',{'class':'tale__vine','viewBox':'0\x200\x2040\x20150','preserveAspectRatio':'xMidYMid\x20meet','aria-hidden':'true'});bY['append'](E('path',{'class':'tale__vine-guide','d':M}),E('path',{'class':'tale__vine-line','d':M,'pathLength':'1'}));var bZ=bY['lastChild'],c0=N['map'](function(c2){var c3=E('path',{'class':'tale__vine-leaf','d':c2[0x1]});return bY['appendChild'](c3),{'node':c3,'at':c2[0x0]};});bX['appendChild'](bY);var c1=null;return bW&&(c1=D('span','tale__medal',String(bW)),c1['setAttribute']('aria-hidden','true'),bX['appendChild'](c1)),{'node':bX,'svg':bY,'line':bZ,'leaves':c0,'medal':c1};}function P(bW,bX,bY){var bZ=D('figure','tale__card\x20'+bY+'\x20reveal');bZ['appendChild'](I(bW));if(bX)bZ['appendChild'](D('figcaption','',bX));return bZ;}var Q=J('tale__head\x20reveal',[B['coupleInitials']&&D('p','tale__initials',B['coupleInitials']),D('h2','tale__title',B['introTitle']),D('p','tale__subtitle',B['introSubtitle'])]),R=[],S=[];A['append'](Q,P(B['introImage'],'','tale__card--intro')),B['events']['forEach'](function(bW,bX){var bY=O(bX+0x1),bZ=L(bW,bX+0x1);S['push'](bY),R['push'](bZ),A['append'](bY['node'],bZ['node']);});var T=C+'decor-';function U(bW,bX,bY){var bZ=D('img','ornament\x20'+bX+(bY?'\x20ornament--flip':''));return bZ['alt']='',bZ['loading']='lazy',bZ['decoding']='async',G['push']([bZ,T+bW+'.webp']),bZ['setAttribute']('aria-hidden','true'),bZ['style']['setProperty']('--bob',(0x5+Math['random']()*2.5)['toFixed'](0x2)+'s'),bZ['style']['animationDelay']=(-Math['random']()*0x5)['toFixed'](0x2)+'s',bZ;}Q['append'](U('lantern','ornament--hang\x20ornament--head-l'),U('lantern','ornament--hang\x20ornament--head-r')),A['children'][0x1]['appendChild'](U('blossom-spray','ornament--intro')),R['forEach'](function(bW,bX){var bY=bX%0x2?'jhumka':'lantern',bZ=bX%0x2?'lantern':'jhumka';bW['node']['append'](U(bY,'ornament--hang\x20ornament--edge-l'),U(bZ,'ornament--hang\x20ornament--edge-r'));});var V=new IntersectionObserver(function(bW){bW['forEach'](function(bX){if(!bX['isIntersecting'])return;bX['target']['classList']['add']('is-near'),V['unobserve'](bX['target']);});},{'rootMargin':'100%\x200px'});V['observe'](z),R['forEach'](function(bW){V['observe'](bW['node']);});function W(bW){return Math['min'](Math['max'](bW,0x0),0x1);}function X(bW){return bW<0.5?0x4*bW*bW*bW:0x1-Math['pow'](-0x2*bW+0x2,0x3)/0x2;}function Y(bW,bX,bY){if(!bW['animate'])return;var bZ=bW['offsetWidth'],c0=bW['offsetHeight'],c1=bX||0x6,c2=c1+Math['floor'](Math['random']()*((bY||0xa)-c1+0x1));for(var c3=0x0;c3<c2;c3++){var c4=D('i','book-petal'+(c3%0x3===0x0?'\x20book-petal--marigold':'')),c5=(Math['random']()-0.5)*0x78,c6=(Math['random']()<0.5?-0x1:0x1)*(0xf0+Math['random']()*0x12c),c7=c0*(0.55+Math['random']()*0.35);c4['style']['left']=((0.1+Math['random']()*0.8)*bZ)['toFixed'](0x1)+'px',bW['appendChild'](c4),c4['animate']([{'transform':'translate(0,\x20-24px)\x20rotate(0deg)','opacity':0x0},{'transform':'translate('+(c5*-0.4)['toFixed'](0x1)+'px,\x20'+(c7*0.4)['toFixed'](0x1)+'px)\x20rotate('+(c6*0.4)['toFixed'](0x1)+'deg)','opacity':0.9,'offset':0.4},{'transform':'translate('+c5['toFixed'](0x1)+'px,\x20'+c7['toFixed'](0x1)+'px)\x20rotate('+c6['toFixed'](0x1)+'deg)','opacity':0x0}],{'duration':0x960+Math['random']()*0x578,'delay':Math['random']()*0x190,'easing':'ease-in-out','fill':'both'})['onfinish']=function(){this['effect']['target']['remove']();};}}function Z(){R['forEach'](function(bW){bW['node']['classList']['add']('ebook--flat'),bW['page']['classList']['add']('is-shown');}),S['forEach'](function(bW){bW['line']['style']['strokeDashoffset']=0x0,bW['leaves']['forEach'](function(bX){bX['node']['classList']['add']('is-on');});if(bW['medal'])bW['medal']['classList']['add']('is-on');});}function a0(){var bW=z['querySelector']('.tale__drift'),bX=![],bY=0x0;function bZ(){bY=parseFloat(getComputedStyle(z)['getPropertyValue']('--spread'))||0x0,R['forEach'](function(c3){c3['last']=undefined;});}function c0(c3,c4,c5,c6){c3['shade']['style']['opacity']=c4,c3['shade']['style']['willChange']=c6?'opacity':'',c3['shine']['style']['transform']='translateX('+(-0xc8/0x3*c5)['toFixed'](0x2)+'%)',c3['shine']['style']['willChange']=c6?'transform':'';}function c1(){bX=![];var c3=window['innerHeight'],c4=z['getBoundingClientRect']();if(c4['bottom']<-c3||c4['top']>0x2*c3)return;var c5=R['map'](function(c7){return c7['body']['getBoundingClientRect']();}),c6=S['map'](function(c7){return c7['svg']['getBoundingClientRect']();});bW['style']['translate']='0\x20'+(-c4['top']*0.2)['toFixed'](0x1)+'px',R['forEach'](function(c7,c8){var c9=c5[c8],ca=W((0.85*c3-c9['top'])/(0.4*c3+c9['height']/0x2));if(ca===c7['last'])return;var cb=X(ca),cc=ca>0x0&&ca<0x1,cd=Math['sin'](cb*Math['PI'])*0x1e;c7['body']['style']['transform']=bY&&cb?'translateX('+(c7['dir']*c9['width']/0x2*bY*cb)['toFixed'](0x2)+'px)':'',c7['floor']['style']['transform']=bY&&cb?'scaleX('+(0x1+bY*cb)['toFixed'](0x4)+')':'',c7['cover']['style']['transform']=cb?'translateZ('+cd['toFixed'](0x1)+'px)\x20rotateY('+(c7['dir']*-0xb4*cb)['toFixed'](0x2)+'deg)':'',c7['cover']['style']['willChange']=cc?'transform':'',c7['body']['style']['willChange']=cc?'transform':'',c0(c7['front'],cc?(Math['min'](cb*0x2,0x1)*0.55)['toFixed'](0x3):0x0,cb,cc),c0(c7['back'],cc?(Math['min']((0x1-cb)*0x2,0x1)*0.55)['toFixed'](0x3):0x0,0x1-cb,cc),c7['page']['classList']['toggle']('is-shown',cb>=0.7);if(c7['last']!==undefined&&c7['last']<0x1&&ca===0x1)Y(c7['petals']);c7['last']=ca;}),S['forEach'](function(c7,c8){var c9=c6[c8],ca=W((0.9*c3-c9['top'])/(0.35*c3+c9['height']));if(ca===c7['last'])return;c7['last']=ca,c7['line']['style']['strokeDashoffset']=(0x1-ca)['toFixed'](0x3),c7['leaves']['forEach'](function(cb){cb['node']['classList']['toggle']('is-on',ca>=cb['at']);});if(c7['medal'])c7['medal']['classList']['toggle']('is-on',ca>=0.98);});}function c2(){if(bX)return;bX=!![],requestAnimationFrame(c1);}bZ(),c1(),window['addEventListener']('scroll',c2,{'passive':!![]}),window['addEventListener']('resize',function(){bZ(),c2();});}if(h)Z();else a0();var a1=document.querySelector('.gallery'),a2=JSON.parse(a1.querySelector('.gallery-config').textContent),a3=a2.images||'',a4=a2.artwork||a3,a5=a2.photos;
(function(){
  function svgIcon(d){
    var s=E('svg',{viewBox:'0 0 24 24','aria-hidden':'true'});
    s.appendChild(E('path',{d:d}));
    return s;
  }
  function arrowBtn(cls,label,d){
    var b=D('button','gallery__arrow '+cls);
    b.type='button';
    b.setAttribute('aria-label',label);
    b.appendChild(svgIcon(d));
    return b;
  }
  function makePhotoImg(src,photo,cls){
    var im=D('img',cls);
    im.src=a3+src;
    im.alt=photo.caption||'';
    im.draggable=false;
    im.decoding='async';
    if(photo.focus) im.style.objectPosition=photo.focus;
    return im;
  }
  function wrapIdx(i){
    return ((i%a5.length)+a5.length)%a5.length;
  }

  var head=D('header','gallery__head reveal'),
      divImg=D('img','gallery__divider');
  divImg.src=a4+'gallery-divider.webp';
  divImg.alt='';
  divImg.loading='lazy';
  head.append(D('h2','title',a2.title),D('p','gallery__subtitle',a2.subtitle),divImg);

  var stage=D('div','gallery__stage reveal'),
      track=D('div','gallery__track');
  stage.append(track);

  var caption=D('p','gallery__caption');
  caption.append(D('span','is-on',a5[0].caption||''),D('span'));

  var dots=D('div','gallery__dots');
  dots.setAttribute('aria-label','Choose a photo');

  a5.forEach(function(photo,i){
    var dot=D('button','gallery__dot');
    dot.type='button';
    dot.setAttribute('aria-label','Photo '+(i+1)+' of '+a5.length);
    dot.appendChild(D('i'));
    dots.appendChild(dot);
  });

  a1.append(head,stage,caption,dots);

  var lb=D('div','lightbox'),
      lbImg=D('img','lightbox__img'),
      lbCap=D('p','lightbox__caption'),
      lbClose=arrowBtn('lightbox__close','Close','M6 6l12 12M18 6 6 18'),
      lbPrev=arrowBtn('gallery__arrow--prev','Previous photo','M15 5l-7 7 7 7'),
      lbNext=arrowBtn('gallery__arrow--next','Next photo','M9 5l7 7-7 7');
  lb.hidden=true;
  lb.setAttribute('role','dialog');
  lb.setAttribute('aria-modal','true');
  lb.setAttribute('aria-label','Photo, full screen');
  lbImg.draggable=false;
  lb.append(lbImg,lbCap,lbPrev,lbNext,lbClose);
  document.body.appendChild(lb);

  var centerIdx=0,lbOpen=false,paused=false,timer=null,inView=false,touchX=0,touchY=0;
  var cards=[];

  function createSlide(slot){
    var idx=wrapIdx(centerIdx+slot);
    var slide=D('div','gallery__slide'),
        win=D('div','gallery__window'),
        art=D('img','gallery__art'),
        kal=D('div','gallery__kalira'),
        kalImg=D('img'),
        photoImg=makePhotoImg(a5[idx].src,a5[idx],'gallery__photo');
    slide.tabIndex=0;
    slide.setAttribute('role','button');
    slide.setAttribute('data-pos',String(slot));
    art.src=a4+'gallery-frame-rect.webp';
    art.alt='';
    art.draggable=false;
    kalImg.src=a4+'gallery-kalira.webp';
    kalImg.alt='';
    kal.setAttribute('aria-hidden','true');
    kal.appendChild(kalImg);
    win.appendChild(photoImg);
    slide.append(win,art,kal);
    track.appendChild(slide);
    return {el:slide,img:photoImg,kalImg:kalImg,slot:slot,idx:idx};
  }

  for(var s=-3;s<=3;s++) cards.push(createSlide(s));

  function updateCardPhoto(card,idx){
    card.idx=wrapIdx(idx);
    var p=a5[card.idx];
    card.img.src=a3+p.src;
    card.img.alt=p.caption||'';
    card.img.style.objectPosition=p.focus||'50% 50%';
  }

  function swingCenterKalira(){
    if(h) return;
    var c=cards.find(function(x){return x.slot===0;});
    if(!c||!c.kalImg.animate) return;
    c.kalImg.animate([
      {transform:'rotate(0deg)'},
      {transform:'rotate(12deg)',offset:0.15},
      {transform:'rotate(-8deg)',offset:0.42},
      {transform:'rotate(5deg)',offset:0.68},
      {transform:'rotate(-2deg)',offset:0.85},
      {transform:'rotate(0deg)'}
    ],{duration:1200,easing:'cubic-bezier(.3,.1,.3,1)'});
  }

  function syncUI(){
    var p=a5[centerIdx];
    Array.prototype.forEach.call(dots.children,function(d,i){
      d.classList.toggle('is-on',i===centerIdx);
      if(i===centerIdx) d.setAttribute('aria-current','true');
      else d.removeAttribute('aria-current');
    });
    var spans=caption.children;
    var active=spans[0].classList.contains('is-on')?spans[0]:spans[1];
    var next=active===spans[0]?spans[1]:spans[0];
    if(active.textContent!==(p.caption||'')){
      next.textContent=p.caption||'';
      active.classList.remove('is-on');
      next.classList.add('is-on');
    }
    if(lbOpen){
      lbImg.src=a3+p.src;
      lbImg.alt=p.caption||'';
      lbCap.textContent=p.caption||'';
    }
    cards.forEach(function(c){
      if(c.slot===0){
        c.el.setAttribute('aria-label','Photo '+(centerIdx+1)+' of '+a5.length+(p.caption?': '+p.caption:'')+'. Open full screen');
      } else {
        c.el.setAttribute('aria-label','Move to '+((a5[c.idx]&&a5[c.idx].caption)||('photo '+(c.idx+1))));
      }
    });
  }

  function step(dir){
    if(dir===1){
      var leftOut=cards.find(function(c){return c.slot===-3;});
      if(leftOut){
        leftOut.el.style.transition='none';
        leftOut.slot=4;
        leftOut.el.setAttribute('data-pos','3');
        updateCardPhoto(leftOut,centerIdx+4);
        void leftOut.el.offsetWidth;
        leftOut.el.style.transition='';
      }
      centerIdx=wrapIdx(centerIdx+1);
      cards.forEach(function(c){
        c.slot-=1;
        c.el.setAttribute('data-pos',String(c.slot));
      });
    } else if(dir===-1){
      var rightOut=cards.find(function(c){return c.slot===3;});
      if(rightOut){
        rightOut.el.style.transition='none';
        rightOut.slot=-4;
        rightOut.el.setAttribute('data-pos','-3');
        updateCardPhoto(rightOut,centerIdx-4);
        void rightOut.el.offsetWidth;
        rightOut.el.style.transition='';
      }
      centerIdx=wrapIdx(centerIdx-1);
      cards.forEach(function(c){
        c.slot+=1;
        c.el.setAttribute('data-pos',String(c.slot));
      });
    }
    swingCenterKalira();
    syncUI();
    resetAuto();
  }

  function stepBy(delta){
    if(delta===0) return;
    var dir=delta>0?1:-1;
    var count=Math.abs(delta);
    step(dir);
    if(count>1){
      setTimeout(function(){stepBy(delta-dir);},140);
    }
  }

  function openLightbox(){
    lbOpen=true;
    lb.hidden=false;
    document.body.style.overflow='hidden';
    syncUI();
    stopAuto();
  }

  function closeLightbox(){
    lbOpen=false;
    lb.hidden=true;
    document.body.style.overflow='';
    startAuto();
  }

  function startAuto(){
    stopAuto();
    if(h||paused||lbOpen||!inView) return;
    a1.classList.add('is-playing');
    timer=setInterval(function(){step(1);},3200);
  }

  function stopAuto(){
    clearInterval(timer);
    timer=null;
    a1.classList.remove('is-playing');
  }

  function resetAuto(){
    if(!h&&!paused&&!lbOpen&&inView) startAuto();
  }

  cards.forEach(function(c){
    c.el.addEventListener('click',function(){
      if(c.slot===0) openLightbox();
      else stepBy(c.slot);
    });
    c.el.addEventListener('keydown',function(e){
      if(e.key==='Enter'||e.key===' '){
        e.preventDefault();
        if(c.slot===0) openLightbox();
        else stepBy(c.slot);
      }
    });
  });

  lbPrev.addEventListener('click',function(){step(-1);});
  lbNext.addEventListener('click',function(){step(1);});
  lbClose.addEventListener('click',closeLightbox);
  lb.addEventListener('click',function(e){if(e.target===lb) closeLightbox();});
  document.addEventListener('keydown',function(e){
    if(!lbOpen) return;
    if(e.key==='Escape') closeLightbox();
    else if(e.key==='ArrowLeft') step(-1);
    else if(e.key==='ArrowRight') step(1);
  });

  Array.prototype.forEach.call(dots.children,function(d,i){
    d.addEventListener('click',function(){
      var diff=(i-centerIdx+a5.length)%a5.length;
      if(diff>a5.length/2) diff-=a5.length;
      stepBy(diff);
    });
  });

  stage.addEventListener('mouseenter',function(){paused=true;stopAuto();});
  stage.addEventListener('mouseleave',function(){paused=false;startAuto();});
  stage.addEventListener('touchstart',function(e){
    if(e.touches.length===1){
      touchX=e.touches[0].clientX;
      touchY=e.touches[0].clientY;
    }
  },{passive:true});
  stage.addEventListener('touchend',function(e){
    if(!e.changedTouches.length) return;
    var dx=e.changedTouches[0].clientX-touchX,
        dy=e.changedTouches[0].clientY-touchY;
    if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){
      step(dx<0?1:-1);
    }
  },{passive:true});

  new IntersectionObserver(function(entries){
    inView=entries[0].isIntersecting;
    if(inView) startAuto();
    else stopAuto();
  },{threshold:0.15}).observe(a1);

  syncUI();
})();
(function(){
  var els=document.querySelectorAll('.reveal');
  if(!els.length) return;
  if(h||!('IntersectionObserver' in window)){
    els.forEach(function(el){el.classList.add('is-visible');});
    return;
  }
  var ro=new IntersectionObserver(function(entries,obs){
    entries.forEach(function(entry){
      if(!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      obs.unobserve(entry.target);
    });
  },{threshold:0.08,rootMargin:'0px 0px -30px 0px'});
  els.forEach(function(el){ro.observe(el);});
})();
var aS=new IntersectionObserver(function(bW){bW['forEach'](function(bX){bX['target']['classList']['toggle']('is-off',!bX['isIntersecting']);});});document['querySelectorAll']('.intro,\x20.invitation,\x20.tale,\x20.gallery')['forEach'](function(bW){aS['observe'](bW);});var aT=document['querySelector']('.rsvp'),aU=aT['querySelector']('.rsvp__guests'),aV=document['querySelector']('.film__couple')['textContent']['replace'](/\s+/g,'\x20')['trim']();aT['addEventListener']('change',function(){var bW=aT['elements']['attending']['value']==='Joyfully\x20accepts';aU['hidden']=!bW,aT['elements']['guests']['disabled']=!bW;}),aT['addEventListener']('submit',function(bW){bW['preventDefault']();var bX=new FormData(aT),bY=bX['get']('attending')==='Joyfully\x20accepts',bZ=String(bX['get']('message'))['trim'](),c0=['RSVP\x20—\x20'+aV,'','Name:\x20'+String(bX['get']('name'))['trim'](),'Phone:\x20'+String(bX['get']('phone'))['trim'](),bX['get']('attending')+(bY?'\x20·\x20Guests:\x20'+bX['get']('guests'):'')];if(bZ)c0['push']('',bZ);window['open']('https://wa.me/'+aT['dataset']['whatsapp']+'?text='+encodeURIComponent(c0['join']('\x0a')),'_blank','noopener');});var aW=document['querySelector']('.finale'),aX=JSON['parse'](aW['querySelector']('.finale-config')['textContent']),aY=aX['images']||'',aZ=new Date(aX['weddingDateTime'])['getTime'](),b0=[[10.892,54.108],[20.786,70.539],[30.035,71.105],[38.857,55.241],[56.643,55.241],[65.678,71.388],[75.071,70.539],[84.928,54.108]],b1=[['days','Days'],['hours','Hours'],['minutes','Minutes'],['seconds','Seconds']],b2=['Today','is','the','Day!'];function b3(bW,bX){var bY=D('img',bX);return bY['src']=aY+bW,bY['alt']='',bY['loading']='lazy',bY['decoding']='async',bY['draggable']=![],bY;}function b4(bW){var bX=D('div',bW);return bX['setAttribute']('aria-hidden','true'),bX['append'](b3('finale-dove-up.webp'),b3('finale-dove-down.webp')),bX;}var b5=D('div','finale__sky'),b6=D('div','finale__sky-art'),b7=D('div','finale__glow');b5['setAttribute']('aria-hidden','true'),b5['append'](b6,b7);var b8=D('section','finale__main');b8['setAttribute']('aria-labelledby','finale-title');var b9=D('h2','finale__title');b9['id']='finale-title',b9['append'](D('span','finale__lead',aX['heading']),D('span','finale__forever',aX['headingScript']));var ba=D('div','finale__countdown'),bb=D('div','finale__toran'),bc=D('div','finale__pendants'),bd=D('div','finale__shower');bd['setAttribute']('aria-hidden','true'),bb['setAttribute']('aria-hidden','true'),bb['appendChild'](b3('finale-toran.webp')),b0['forEach'](function(bW,bX){var bY=b3('finale-bell.webp','finale__bell');bY['style']['left']=bW[0x0]+'%',bY['style']['top']=bW[0x1]+'%',bY['style']['setProperty']('--t',2.4+bX%0x3*0.45+'s'),bY['style']['setProperty']('--d',-bX*0.7+'s'),bb['appendChild'](bY);}),bc['setAttribute']('role','timer'),bc['setAttribute']('aria-label','Time\x20until\x20the\x20wedding');var be=b1['map'](function(bW,bX){var bY=D('div','cd\x20cd--'+(bX+0x1)),bZ=D('div','cd__swing'),c0=D('div','cd__face'),c1=D('span','cd__num');return c1['appendChild'](D('span','','00')),c0['append'](c1,D('span','cd__label',bW[0x1])),bZ['append'](b3('finale-pendant.webp','cd__frame'),b3('finale-pendant-tassels.webp','cd__tassels'),c0),bY['append'](D('span','cd__thread'),bZ),bc['appendChild'](bY),{'swing':bZ,'num':c1,'value':''};});ba['append'](bd,bb,bc);var bf=D('img','finale__divider');bf['src']=aY+'gallery-divider.webp',bf['alt']='',bf['loading']='lazy';var bg=D('p','finale__lines');bg['append'](D('span','',aX['line1']),D('span','',aX['line2']));var bh=D('div','sendoff'),bi=D('button','sendoff__btn'),bj=D('div','sendoff__line'),bk=E('svg',{'class':'sendoff__string','aria-hidden':'true'}),bl=D('div','sendoff__notes');bi['type']='button',bi['append'](b3('finale-dove-up.webp'),'Send\x20a\x20blessing'),bl['setAttribute']('aria-label','Blessings\x20sent'),bj['append'](bk,bl),bh['append'](bi,bj);var bm=F('flourish','flourish');b8['append'](b9,bm,ba,bf,bg,bh);var bn=D('footer','finale__foot'),bo=D('p','finale__made'),bp=D('b','','♥');bp['setAttribute']('aria-label','love'),bo['append']('Made\x20with\x20',bp,'\x20for\x20our\x20people');var bq=D('p','finale__credit');bq['append']('A\x20little\x20piece\x20of\x20forever,\x20crafted\x20by\x20developer.');var bs=D('p','finale__when');bs['append'](aX['dateText'],D('br'),aX['venueText']),bn['append'](D('p','finale__love','With\x20all\x20our\x20love'),D('p','finale__names',aX['coupleNames']),D('p','finale__families',aX['families']),bs,bo,bq),aW['append'](b5,b8,bn);function bt(){var bW=b6['offsetWidth'],bX=b6['offsetHeight'],bY=Math['max'](bW/0x400,bX/0x600),bZ=0x400*bY,c0=0x600*bY;aW['style']['setProperty']('--sun-x',(bW-bZ)/0x2+bZ*0.42-bW*0.04+'px'),aW['style']['setProperty']('--sun-y',bX-c0+c0*0.8+'px');}var bu=![];function bv(bW,bX){if(bW['value']===bX)return;var bY=bW['value']==='';bW['value']=bX;var bZ=bW['num']['lastElementChild'],c0=D('span','',bX);if(bY||h){bW['num']['replaceChildren'](c0);return;}bZ['className']='is-out',c0['className']='is-in',bW['num']['appendChild'](c0),setTimeout(function(){bZ['remove']();},0x140);}function bw(){if(h)return;be['forEach'](function(bW,bX){bW['swing']['animate']([{'transform':'rotate(0deg)'},{'transform':'rotate(12deg)','offset':0.15},{'transform':'rotate(-8deg)','offset':0.4},{'transform':'rotate(4deg)','offset':0.65},{'transform':'rotate(0deg)'}],{'duration':0x640,'delay':bX*0x5a,'easing':'ease-out'});});}function bx(){var bW=Math['max'](0x0,Math['floor']((aZ-Date['now']())/0x3e8));if(bW===0x0){!bu&&(bu=!![],aW['classList']['add']('is-today'),bc['setAttribute']('aria-label','Today\x20is\x20the\x20day'),be['forEach'](function(bY,bZ){bv(bY,b2[bZ]);}),bw(),!h&&(Y(bd,0xa,0xe),setTimeout(function(){Y(bd,0x8,0xc);},0x384)));return;}var bX=[Math['floor'](bW/0x15180),Math['floor'](bW/0xe10)%0x18,Math['floor'](bW/0x3c)%0x3c,bW%0x3c];be['forEach'](function(bY,bZ){bv(bY,String(bX[bZ])['padStart'](0x2,'0'));});}var by=0x18,bz=0x0;function bA(bW){var bX=bz?bW/bz:0x0;return 0x6+0x4*by*bX*(0x1-bX);}function bB(){bz=bj['clientWidth'];var bW=bz;bk['setAttribute']('viewBox','0\x200\x20'+bW+'\x20'+(by*0x2+0xc)),bk['setAttribute']('height',by*0x2+0xc),bk['replaceChildren'](E('path',{'d':'M0\x206Q'+bW/0x2+'\x20'+(0x6+0x2*by)+'\x20'+bW+'\x206','fill':'none','stroke':'#B8862F','stroke-width':'1.4','stroke-linecap':'round'}));for(var bX=0xe;bX<bW-0x6;bX+=0x1e){bk['appendChild'](E('circle',{'cx':bX,'cy':bA(bX)+0.5,'r':bX%0x3c<0x1e?2.6:1.8,'fill':bX%0x3c<0x1e?'#EE9420':'#F7B7C0'}));}}var bC=[],bD=0x3;function bE(bW){var bX=bz/bD,bY=bX*(bW+0.5);return{'x':bY,'y':bA(bY)};}function bF(){bD=window['innerWidth']<0x300?0x3:0x5;var bW=bz/bD,bX=Math['min'](bW*0.98,0xc8);bl['style']['setProperty']('--nw',bX['toFixed'](0x1)+'px'),bC['forEach'](function(bY,bZ){var c0=bE(bZ);bY['node']['style']['setProperty']('--x',(c0['x']-bX/0x2)['toFixed'](0x1)+'px'),bY['node']['style']['setProperty']('--y',(c0['y']-0x6+(bZ%0x2?0x8:0x0))['toFixed'](0x1)+'px');});}function bG(bW){var bX=D('button','note'),bY=D('span','note__swing'),bZ=D('span','note__card'),c0=D('span','note__text',bW['message']);bX['type']='button',bX['setAttribute']('aria-expanded','false'),bX['setAttribute']('aria-label',bW['message']+(bW['name']?',\x20from\x20'+bW['name']:'')+'.\x20Tap\x20to\x20enlarge');if(bW['name'])c0['appendChild'](D('span','note__by','—\x20'+bW['name']));return bX['style']['setProperty']('--tilt',(Math['random']()*0x8-0x4)['toFixed'](0x1)+'deg'),bY['style']['setProperty']('--t',(2.8+Math['random']()*1.6)['toFixed'](0x2)+'s'),bY['style']['animationDelay']=(-Math['random']()*0x3)['toFixed'](0x2)+'s',bZ['appendChild'](c0),bY['appendChild'](bZ),bX['appendChild'](bY),bX['addEventListener']('click',function(){var c1=!bX['classList']['contains']('is-open');bC['forEach'](function(c2){c2['node']['classList']['remove']('is-open'),c2['node']['setAttribute']('aria-expanded','false');}),bX['classList']['toggle']('is-open',c1),bX['setAttribute']('aria-expanded',String(c1));}),{'node':bX,'swing':bY};}function bH(){if(bC['length']<bD)return;var bW=bC['shift'](),bX=bW['node']['animate']([{'transform':getComputedStyle(bW['node'])['transform'],'opacity':0x1},{'transform':getComputedStyle(bW['node'])['transform']+'\x20translate(-20px,\x20-140px)\x20rotate(-18deg)','opacity':0x0}],{'duration':h?0x12c:0x44c,'easing':'ease-in','fill':'forwards'});bX['onfinish']=function(){bW['node']['remove']();},bF();}function bI(bW,bX){var bY=bG(bW);bC['push'](bY),bl['appendChild'](bY['node']),bF();if(bX)return bY;return h?bY['node']['animate']([{'opacity':0x0},{'opacity':0x1}],{'duration':0x190}):bY['swing']['animate']([{'transform':'rotate(25deg)\x20scale(.5)','opacity':0x0},{'transform':'rotate(25deg)\x20scale(1)','opacity':0x1,'offset':0.12},{'transform':'rotate(-12deg)','offset':0.42},{'transform':'rotate(6deg)','offset':0.68},{'transform':'rotate(-2deg)','offset':0.86},{'transform':'rotate(0deg)'}],{'duration':0x514,'easing':'ease-out'}),bY;}function bJ(bW,bX){var bY=[];for(var bZ=0x0;bZ<bW['length']-0x1;bZ++){var c0=bW[bZ-0x1]||bW[bZ],c1=bW[bZ],c2=bW[bZ+0x1],c3=bW[bZ+0x2]||c2;for(var c4=0x0;c4<bX;c4++){var c5=c4/bX,c6=c5*c5,c7=c6*c5;bY['push']([0.5*(0x2*c1[0x0]+(-c0[0x0]+c2[0x0])*c5+(0x2*c0[0x0]-0x5*c1[0x0]+0x4*c2[0x0]-c3[0x0])*c6+(-c0[0x0]+0x3*c1[0x0]-0x3*c2[0x0]+c3[0x0])*c7),0.5*(0x2*c1[0x1]+(-c0[0x1]+c2[0x1])*c5+(0x2*c0[0x1]-0x5*c1[0x1]+0x4*c2[0x1]-c3[0x1])*c6+(-c0[0x1]+0x3*c1[0x1]-0x3*c2[0x1]+c3[0x1])*c7)]);}}return bY['push'](bW[bW['length']-0x1]),bY;}function bK(bW,bX){var bY=[0x0];for(var bZ=0x1;bZ<bW['length'];bZ++){bY['push'](bY[bZ-0x1]+Math['hypot'](bW[bZ][0x0]-bW[bZ-0x1][0x0],bW[bZ][0x1]-bW[bZ-0x1][0x1]));}var c0=bY[bY['length']-0x1]||0x1,c1=bX;return bW['map'](function(c2,c3){var c4=bW[Math['min'](c3+0x1,bW['length']-0x1)],c5=bW[Math['max'](c3-0x1,0x0)],c6=c4[0x0]-c5[0x0],c7=c4[0x1]-c5[0x1];if(Math['abs'](c6)>0x2)c1=c6<0x0?-0x1:0x1;var c8=Math['max'](-0x19,Math['min'](0x19,Math['atan2'](c7,Math['abs'](c6)||0x1)*0xb4/Math['PI']*0.6));return{'offset':bY[c3]/c0,'transform':'translate('+c2[0x0]['toFixed'](0x1)+'px,\x20'+c2[0x1]['toFixed'](0x1)+'px)\x20scaleX('+c1+')\x20rotate('+c8['toFixed'](0x1)+'deg)'};});}var bL=![],bM=0x0;function bN(bW){bL=bW,bi['disabled']=bW;}function bO(bW){if(bL)return;bH();var bX=bC['length'];if(h){bI(bW);return;}bN(!![]);var bY=bh['getBoundingClientRect'](),bZ=bY['width'],c0=[bi['offsetLeft']+bi['offsetWidth']/0x2,bi['offsetTop']+bi['offsetHeight']/0x2],c1=bE(bX),c2=[bj['offsetLeft']+c1['x'],bj['offsetTop']+c1['y']+0x4],c3=c2[0x0]<bZ/0x2?-0x1:0x1,c4=c3<0x0?0x22:bZ-0x22,c5=bi['offsetTop']-0xc,c6=bi['offsetTop']+bi['offsetHeight'],c7=bj['offsetTop']-c6,c8=[c0,[c0[0x0]+c3*bZ*0.16,c5],[c4,c5+0x6],[c4+c3*-0x6,c6+c7*0.55],[c0[0x0]+c3*bZ*0.12,c6+c7*0.3],[c2[0x0]-c3*0x28,c2[0x1]-0x46],[c2[0x0],c2[0x1]-0x1e]],c9=b4('dove');bh['appendChild'](c9);var ca=c9['animate'](bK(bJ(c8,0x8),c3),{'duration':0x76c,'easing':'cubic-bezier(.4,\x20.1,\x20.45,\x201)','fill':'forwards'});ca['onfinish']=function(){bI(bW);var cb=c3<0x0?-0x5a:bZ+0x5a,cc=bJ([[c2[0x0],c2[0x1]-0x1e],[c2[0x0]+c3*0x3c,c2[0x1]-0x40],[cb,c2[0x1]-0x78]],0x8),cd=c9['animate'](bK(cc,c3),{'duration':0x384,'easing':'ease-in','fill':'forwards'});c9['animate']([{'opacity':0x1},{'opacity':0x1,'offset':0.4},{'opacity':0x0}],{'duration':0x384,'fill':'forwards'}),cd['onfinish']=function(){c9['remove'](),bN(![]);};};}bi['addEventListener']('click',function(){var bW=aX['blessings'];bO({'message':bW[bM%bW['length']]}),bM++;});var bP=0x0;function bQ(){var bW=b4('finale__sky-dove'),bX=Math['random']()<0.5,bY=aW['clientWidth'],bZ=0x14+Math['random']()*0x32,c0=bX?-0x3c:bY+0x3c,c1=bX?bY+0x3c:-0x3c,c2=bX?0x1:-0x1;aW['appendChild'](bW),bW['animate']([{'transform':'translate('+c0+'px,\x20'+bZ+'px)\x20scaleX('+c2+')'},{'transform':'translate('+(c0+c1)/0x2+'px,\x20'+(bZ-0x12)+'px)\x20scaleX('+c2+')'},{'transform':'translate('+c1+'px,\x20'+(bZ+0x6)+'px)\x20scaleX('+c2+')'}],{'duration':0x2af8+Math['random']()*0xbb8,'easing':'linear'})['onfinish']=function(){bW['remove']();};}function bR(){clearTimeout(bP);if(h)return;bP=setTimeout(function(){bQ(),bR();},0x2ee0+Math['random']()*0x1770);}var bS=0x0;new IntersectionObserver(function(bW){var bX=bW[0x0]['isIntersecting'];aW['classList']['toggle']('is-off',!bX),clearInterval(bS),clearTimeout(bP),bX&&(bx(),bS=setInterval(bx,0x3e8),bR());})['observe'](aW),new IntersectionObserver(function(bW,bX){if(!bW[0x0]['isIntersecting'])return;aW['classList']['add']('is-near'),bX['disconnect']();},{'rootMargin':'100%\x200px'})['observe'](aW);function bT(){bt(),bB(),bF();}bx(),bT(),window['addEventListener']('resize',bT);var bU=![];function bV(){if(bU||i&&i['saveData'])return;bU=!![];var bW=['book-cover.webp','book-lining.webp','book-page.webp']['map'](function(bY){return C+bY;})['concat'](Array['prototype']['map']['call'](document['querySelectorAll']('img[loading=\x22lazy\x22]'),function(bY){return bY['src'];}))['concat'](a5['map'](function(bY){return a3+bY['src'];}),aY+'finale-bg.webp',aY+'finale-note.webp')['map'](function(bY){return new URL(bY,document['baseURI'])['href'];})['filter'](function(bY,bZ,c0){return c0['indexOf'](bY)===bZ;});function bX(){var bY=bW['shift']();if(!bY)return;var bZ=new Image();bZ['onload']=bZ['onerror']=bX,bZ['src']=bY;}if(document['readyState']==='complete')setTimeout(bX,0x0);else window['addEventListener']('load',bX,{'once':!![]});}}());