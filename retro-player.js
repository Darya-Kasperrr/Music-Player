// JS extracted from retro-player.html

'use strict';

// DOM
const videoEl   = document.getElementById('videoEl');
const videoWrap = document.getElementById('videoWrapper');
const lcdTitle  = document.getElementById('lcdTitle');
const lcdTime   = document.getElementById('lcdTime');
const lcdDur    = document.getElementById('lcdDur');
const lcdTrk    = document.getElementById('lcdTrk');
const lcdVol    = document.getElementById('lcdVol');
const seekFill  = document.getElementById('seekFill');
const seekTrack = document.getElementById('seekTrack');
const sCur      = document.getElementById('sCur');
const sTotal    = document.getElementById('sTotal');
const reelL     = document.getElementById('reelL');
const reelR     = document.getElementById('reelR');
const reelTitle = document.getElementById('reelTitle');
const ctrNum    = document.getElementById('ctrNum');
const trackList = document.getElementById('trackList');
const volSlider = document.getElementById('volSlider');
const volNum    = document.getElementById('volNum');
const btnPlay   = document.getElementById('btnPlay');
const btnStop   = document.getElementById('btnStop');
const btnPrev   = document.getElementById('btnPrev');
const btnNext   = document.getElementById('btnNext');
const btnRw     = document.getElementById('btnRw');
const btnFf     = document.getElementById('btnFf');
const btnRep    = document.getElementById('btnRep');
const btnShuf   = document.getElementById('btnShuf');
const fileInput    = document.getElementById('fileInput');
const fileInputAdd = document.getElementById('fileInputAdd');
const tagRep    = document.getElementById('tagRep');
const tagShuf   = document.getElementById('tagShuf');
const vuML      = document.getElementById('vuML');
const vuMR      = document.getElementById('vuMR');
const vuNL      = document.getElementById('vuNL');
const vuNR      = document.getElementById('vuNR');
const modeA     = document.getElementById('modeA');
const modeV     = document.getElementById('modeV');
const specEl    = document.getElementById('specEl');
const playlistBody = document.getElementById('playlistBody');

// ...rest of JS from <script> in retro-player.html...
