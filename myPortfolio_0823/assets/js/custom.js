/*
* JavaScript を使って リロードされたらトップページへリダイレクト する仕組みを入れます
* 最新ブラウザ向け（Navigation API）
*/
    const navEntries = performance.getEntriesByType("navigation");
    if (navEntries.length > 0 && navEntries[0].type === "reload") {
        window.location.href = "/index.html"; // トップページのパスに変更
    }



/* Close collapsed nav when any non-dropdown link is clicked*/
(function() {
    // DOMが準備できたら
    document.addEventListener('DOMContentLoaded', function () {
      var $nav = $('#navbar-menu');               // 折りたたみ対象
      var $toggleBtn = $('.navbar-toggle');       // ハンバーガーボタン
      var $toggleIcon = $('.navbar-toggle i');    // その中の <i class="fa ...">

      // 1) メニュー内のリンクをクリックしたら閉じる
      //  ドロップダウン開閉用の .dropdown-toggle は除外
      $('#navbar-menu a:not(.dropdown-toggle)').on('click', function () {
        // モバイル表示(=トグルボタンが見えてる)のときだけ閉じる
        if ($toggleBtn.is(':visible')) {
          $nav.collapse('hide');
        }
      });

      // 2) 開閉イベントでアイコンを切り替える
      // Bootstrap 3: 'shown.bs.collapse' / 'hidden.bs.collapse' & class 'in'
      // Bootstrap 4/5: 同イベント & class 'show'（両対応）
      $nav.on('shown.bs.collapse', function () {
        $toggleIcon.removeClass('fa-bars').addClass('fa-times');
      });
      $nav.on('hidden.bs.collapse', function () {
        $toggleIcon.removeClass('fa-times').addClass('fa-bars');
      });

      // 念のため、トグルボタンを押した直後にもアイコンを同期（環境差対策）
      $toggleBtn.on('click', function () {
        setTimeout(function () {
          if ($nav.hasClass('in') || $nav.hasClass('show')) {
            $toggleIcon.removeClass('fa-bars').addClass('fa-times');
          } else {
            $toggleIcon.removeClass('fa-times').addClass('fa-bars');
          }
        }, 0);
      });
    });
  })();

$(document).ready(function(){
	"use strict";
    
/*==================================
* Author        : "KAUNG"
* Template Name : K HTML Template
* Version       : 1.0
==================================== */



/*=========== TABLE OF CONTENTS ===========
1. Scroll To Top 
2. Smooth Scroll spy
3. Progress-bar
4. owl carousel
5. welcome animation support
======================================*/

    // 1. Scroll To Top 
		$(window).on('scroll',function () {
			if ($(this).scrollTop() > 600) {
				$('.return-to-top').fadeIn();
			} else {
				$('.return-to-top').fadeOut();
			}
		});
		$('.return-to-top').on('click',function(){
				$('html, body').animate({
				scrollTop: 0
			}, 1500);
			return false;
		});
	
	
	
	// 2. Smooth Scroll spy
		
		$('.header-area').sticky({
           topSpacing:0
        });
		
		//=============

		$('li.smooth-menu a').bind("click", function(event) {
			event.preventDefault();
			var anchor = $(this);
			$('html, body').stop().animate({
				scrollTop: $(anchor.attr('href')).offset().top - 0
			}, 1200,'easeInOutExpo');
		});
		
		$('body').scrollspy({
			target:'.navbar-collapse',
			offset:0
		});

	// 3. Progress-bar
	
		var dataToggleTooTip = $('[data-toggle="tooltip"]');
		var progressBar = $(".progress-bar");
		if (progressBar.length) {
			progressBar.appear(function () {
				dataToggleTooTip.tooltip({
					trigger: 'manual'
				}).tooltip('show');
				progressBar.each(function () {
					var each_bar_width = $(this).attr('aria-valuenow');
					$(this).width(each_bar_width + '%');
				});
			});
		}
	
	// 4. owl carousel
	
		// i. client (carousel)
		
			$('#client').owlCarousel({
				items:7,
				loop:true,
				smartSpeed: 1000,
				autoplay:true,
				dots:false,
				autoplayHoverPause:true,
				responsive:{
						0:{
							items:2
						},
						415:{
							items:2
						},
						600:{
							items:4

						},
						1199:{
							items:4
						},
						1200:{
							items:7
						}
					}
				});
				
				
				$('.play').on('click',function(){
					owl.trigger('play.owl.autoplay',[1000])
				})
				$('.stop').on('click',function(){
					owl.trigger('stop.owl.autoplay')
				})


    // 5. welcome animation support

        $(window).load(function(){
        	$(".header-text h2,.header-text p").removeClass("animated fadeInUp").css({'opacity':'0'});
            $(".header-text a").removeClass("animated fadeInDown").css({'opacity':'0'});
        });

        $(window).load(function(){
        	$(".header-text h2,.header-text p").addClass("animated fadeInUp").css({'opacity':'0'});
            $(".header-text a").addClass("animated fadeInDown").css({'opacity':'0'});
        });
});	

/*--------------------------[JP-Eng 翻訳]-----------------------------*/
 const projects = [
      {
    title: { ja: 'プロジェクト1', en: 'Project 1' },
    desc: { 
      ja: ' Adobe illustratorで制作した学校ロゴです。教育機関にふさわしい「知識」「成長」「創造性」を象徴する色を意識してデザインしました。', 
      en: 'Japanese language school logo create with Adobe Illustrator.Educational institutions can harness this power by selecting colors that symbolize knowledge, growth, and creativity.' 
    },
    tech: 'Adobe Photoshop & Illustrator <p>WEB:<a href="cts_portfolio.html">ポートフォリオ</a></p>'
  },
  {
    title: { ja: 'プロジェクト2', en: 'Project 2' },
    desc: { 
      ja: '「OXFORD BUDDHA VIHARA Japan」は、仏教と日本文化の伝統を巧みに融合したデザインです。中央に配置された法輪（Dharmachakra）は、仏陀の教えと「八正道（はっしょうどう）」を象徴しています。この法輪に桜（さくら）のモチーフを組み合わせることで、ヴィハーラ（仏教寺院）が日本に根ざしていることを表現し、また仏教の重要な考え方である**「無常（すべてのものは移り変わる）」**を示しています。全体のデザインは伝統的かつ装飾的であり、静けさ、調和、そして両方の文化に対する深い敬意を感じさせるものになっています。', 
      en: 'OXFORD BUDDHA VIHARA Japan, Skillfully blends Buddhist and Japanese heritage. The central Dharmachakra (Wheel of Dharma) symbolizes the Buddha\'s teachings and the Noble Eightfold Path, while the integrated sakura (cherry blossom) roots the Vihara in its Japanese context and reflects the Buddhist principle of impermanence. The traditional, ornate design conveys serenity, harmony, and deep respect for both traditions.' 
    },
    tech: 'Adobe Illustrator <p>リンク：<a href="buddha_vihara_portfolio.html">ポートフォリオ</a></p>'
  },
  {
    title: { ja: 'プロジェクト3', en: 'Project 3' },
    desc: { 
      ja: 'Wordpressで制作したインタラクティブなミャンマーの大学CDMを支する会サイトです。要件定義書、設計書、モック画面、ロゴデザインまで作成し、テクニカルサポートをしました。', 
      en: 'Association to Support University CDM in Myanmar.' 
    },
    tech: 'Wordpress, JavaScript, CSS, HTML <p>リンク:<a href="myanmarJapan_CDM.html">ポートフォリオ</a><p>'
  }
    ];

	
    const introText = {
      ja: 'こんにちは。Webデザインと開発を行うクリエイターです。\nこれまで手がけた作品やプロジェクトをまとめたポートフォリオをご覧ください。\nデザインと機能性の両立を大切にしています。',
      en: 'Hello, I’m a creator specializing in web design and development.\n Please take a look at my portfolio showcasing the projects and works I’ve created. \nI value both creativity and functionality in every design.'
    };

    let currentLang = 'ja';
    let currentProjectIndex = null;

    function toggleLanguage() {
      currentLang = currentLang === 'ja' ? 'en' : 'ja';
      document.getElementById('pageTitle').innerText = currentLang === 'ja' ? 'ポートフォリオ' : 'My Portfolio';
      document.getElementById('intro').innerText = introText[currentLang];
      document.getElementById('langButton').innerText = currentLang === 'ja' ? '言語切替 / Language' : 'Switch Language / 言語切替';
      document.getElementById('darkButton').innerText = currentLang === 'ja' ? 'Dark Mode' : 'ダークモード';

      if (document.getElementById('modal').style.display === 'flex') {
        updateModalContent(currentProjectIndex);
      }
    }

    function showModal(index) {
      currentProjectIndex = index;
      updateModalContent(index);
      document.getElementById('modal').style.display = 'flex';
    }

    function updateModalContent(index) {
      document.getElementById('modalTitle').innerText = projects[index].title[currentLang];
      document.getElementById('modalDesc').innerText = projects[index].desc[currentLang];
      document.getElementById('modalTech').innerText = projects[index].tech;
      document.getElementById('techLabel').innerText = currentLang === 'ja' ? '使用技術:' : 'Technologies:';

		// 🔽 techは innerText ではなく innerHTML にする
		
		const techElement = document.getElementById('modalTech');
		const techText = projects[index].tech;

		// WEB: の部分をリンクタグに変換
		const techHtml = techText.replace(
			/(WEB[:：]?\s*)(https?:\/\/[^\s]+)/g,
			'$1<a href="$2" target="_blank">$2</a>'
		);

		techElement.innerHTML = techHtml;
		document.getElementById('techLabel').innerText = currentLang === 'ja' ? '使用技術:' : 'Technologies:';
		}

    function closeModal() {
      document.getElementById('modal').style.display = 'none';
    }

    function toggleDarkMode() {
      const body = document.getElementById('body');
      if (body.style.backgroundColor === 'rgb(17, 24, 39)') {
        body.style.backgroundColor = '#f3f4f6';
        body.style.color = '#000';
      } else {
        body.style.backgroundColor = '#111827';
        body.style.color = '#fff';
      }
    }
	