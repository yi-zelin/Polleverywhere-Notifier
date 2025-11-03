// ==UserScript==
// @name         Polleverywhere New Poll Sound Notifier (Repeatable)
// @namespace    http://tampermonkey.net/
// @version      1.1
// @description  检测 Polleverywhere 网页更新并重复播放声音提醒
// @author       Zelin
// @match        https://pollev.com/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    // 音频元素用于播放提醒声音
    const audio = new Audio('https://audio-previews.elements.envatousercontent.com/files/181619625/preview.mp3');

    // 监听 DOM 变化的配置
    const observerConfig = {
        childList: true,
        subtree: true,
    };

    function handleDomChanges(mutationsList, observer) {
        for (let mutation of mutationsList) {
            if (mutation.type === 'childList') {
                // 检测到 DOM 变化，播放声音提醒
                audio.play();
                console.log('检测到页面更新，播放提醒声音！');
            }
        }
    }

    const observer = new MutationObserver(handleDomChanges);
    observer.observe(document.body, observerConfig);

    console.log('Polleverywhere 新 Poll 提醒脚本已启动！');
})();