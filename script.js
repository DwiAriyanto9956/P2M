// Data Pasaran Togel
const rawData = `NAMA PASARAN	BET CLOSE	RESULT 	LINK RESMI 	LINK ACUAN MERAH	LINK ACUAN BIRU
SHIFT MALAM					
TOTOMACAU PAGI	00:00:01	00:15:00	https://kick.com/live-ttm4d		
KENTUCKYMID	00:30:00	01:00:00	https://www.kylottery.com/apps/draw_gamess	https://www.togelwla88.com/wap	https://w1.vegastogel4d.com/wap
HUAHIN 0100	01:05:00	01:20:00	huahinlottery.com		
FLORIDAMID	01:20:00	01:30:00	https://www.youtube.com/@floridalottery/videos	https://www.togelwla88.com/wap	https://w1.vegastogel4d.com/wap
BANGKOK 0130	01:00:00	01:30:00	https://bangkokpoolstoday.com		
NEWYORKMID	02:15:00	02:25:00	https://nylottery.ny.gov/draw-game?game=win4	https://www.togelwla88.com/wap	https://w1.vegastogel4d.com/wap
BRUNEI 02	02:30:00	02:45:00	https://bruneipools.com/draw-history		
CAROLINA DAY	02:45:00	03:00:00	https://www.wral.com/entertainment/lottery/	https://www.togelwla88.com/wap	https://w1.vegastogel4d.com/wap
OREGON03	03:50:00	04:00:00	https://www.oregonlottery.org/pick-4/winning-numbers/	https://www.togelwla88.com/wap	https://w1.vegastogel4d.com/wap
OREGON06	06:50:00	07:00:00	https://www.oregonlottery.org/pick-4/winning-numbers/	https://www.togelwla88.com/wap	https://w1.vegastogel4d.com/wap
SHIFT PAGI					
BANGKOK 0930	09:00:00	09:30:00	https://bangkokpoolstoday.com/liveDraw		
CALIFORNIA	09:25:00	09:30:00	http://www.calottery.com/play/draw-games/daily-4	https://www.togelwla88.com/wap	https://w1.vegastogel4d.com/wap
FLORIDAEVE	09:35:00	09:45:00	https://www.youtube.com/@floridalottery/videos	https://www.togelwla88.com/wap	https://w1.vegastogel4d.com/wap
OREGON09	09:50:00	10:00:00	https://www.oregonlottery.org/pick-4/winning-numbers/	https://www.togelwla88.com/wap	https://w1.vegastogel4d.com/wap
NEWYORKEVE	10:25:00	10:35:00	https://nylottery.ny.gov/draw-game?game=win4	https://www.togelwla88.com/wap	https://w1.vegastogel4d.com/wap
KENTUCKYEVE	10:45:00	11:00:00	https://www.kylottery.com/apps/draw_games/pick4/index.html	https://www.togelwla88.com/wap	https://w1.vegastogel4d.com/wap
CHELSEA 11	11:00:00	11:15:00	https://chelseapools.co.uk/		
TOTO CAMBODIA LIVE	10:45:00	11:00:00	https://kick.com/totocambodia		
CAROLINAEVE	11:17:00	11:22:00	https://www.wral.com/entertainment/lottery/	https://www.togelwla88.com/wap	https://w1.vegastogel4d.com/wap
BULLSEYE	12:00:00	12:15:00	www.mylotto.co.nz/results/bullseye	https://www.togelwla88.com/wap	https://w1.vegastogel4d.com/wap
POIPET12	12:15:00	12:30:00	https://www.youtube.com/channel/UCASg7YGGNAJ9saOZVeqVVuw		
OREGON12	12:50:00	13:00:00	https://www.oregonlottery.org/pick-4/winning-numbers/		
TOTOMACAU SIANG	13:00:00	13:15:00	https://kick.com/live-ttm4d		
SYDNEY LOTTO	13:25:00	13:50:00	https://kick.com/sydney-lotto-official		
BRUNEI 14	14:30:00	14:45:00	https://bruneipools.com/		
CHELSEA 15	15:00:00	15:15:00	https://chelseapools.co.uk/		
POIPET15	15:15:00	15:30:00	https://www.youtube.com/channel/UCASg7YGGNAJ9saOZVeqVVuw		
TOTOMALI 1530	15:15:00	15:30:00	https://www.youtube.com/@TotoMaliLive		
SHIFT SORE					
TOTOMACAU SORE	16:00:00	16:15:00	https://kick.com/live-ttm4d		
HUAHIN 1630	16:00:00	16:30:00	huahinlottery.com		
KING KONG4D SORE	11:00:00 AM / 17:00:00	17:15:00	https://kingkongpools.com/		
SINGAPORE	17:30:00	17:45:00	http://www.singaporepools.com.sg		
MAGNUM4D	18:10:00	18:40:00	https://www.magnum4d.my/en/		
TOTOMACAU MALAM 1	19:00:00	19:15:00	https://kick.com/live-ttm4d		
CHELSEA 19	19:00:00	19:15:00	https://chelseapools.co.uk/		
POIPET19	19:30:00	19:45:00	https://www.youtube.com/channel/UCASg7YGGNAJ9saOZVeqVVuw		
PCSO	19:50:00	20:10:00	https://www.pcso.gov.ph/LiveStreaming.aspx		
TOTOMALI 2030	20:15:00	20:30:00	https://www.youtube.com/@TotoMaliLive		
HUAHIN 2100	20:30:00	21:00:00	huahinlottery.com		
CHELSEA 21	21:00:00	21:15:00	https://chelseapools.co.uk/		
NEVADA	21:15:00	21:30:00	https://www.nevadalottery.us		
BRUNEI 21	21:30:00	21:45:00	https://bruneipools.com/draw-history		
TOTOMACAU MALAM 2	22:00:00	22:15:00	https://kick.com/live-ttm4d		
POIPET22	22:30:00	22:45:00	https://www.youtube.com/channel/UCASg7YGGNAJ9saOZVeqVVuw		
TOTOMACAU MALAM 3	23:00:00	23:15:00	https://kick.com/live-ttm4d		
HONGKONG LOTTO	22:35:00	23:00:00	https://hongkonglotto.com/		
KING KONG4D MALAM	17:30:00 /11:30:00 	23:45:00	https://kick.com/king-kong-pools		
TOTOMALI 2330	23:15:00	23:30:00	https://www.youtube.com/@TotoMaliLive		`;

// -- State Management --
let lotteryData = [];
let currentShift = 'all';
let currentStatusFilter = 'all';
let currentSearchTerm = '';

// -- Core Functions --
function processData(raw) {
    const lines = raw.split('\n');
    const data = [];
    let shift = '';

    for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        const cols = line.split('\t');
        if (cols[0].startsWith('SHIFT')) {
            shift = cols[0];
            continue;
        }
        if (cols[0] && shift) {
            data.push({
                nama: cols[0].trim(),
                betClose: cols[1] ? cols[1].trim() : '',
                result: cols[2] ? cols[2].trim() : '',
                linkResmi: cols[3] ? cols[3].trim() : '',
                linkMerah: cols[4] ? cols[4].trim() : '',
                linkBiru: cols[5] ? cols[5].trim() : '',
                shift: shift
            });
        }
    }
    return data;
}

function timeToSeconds(str) {
    if (!str || str === '-') return null;
    try {
        let clean = str;
        if (str.includes('/')) {
            const parts = str.split('/');
            clean = parts[parts.length - 1].trim();
        }
        if (clean.includes('AM') || clean.includes('PM')) {
            clean = clean.replace('AM', '').replace('PM', '').trim();
        }
        const parts = clean.split(':');
        if (parts.length >= 2) {
            return parseInt(parts[0]) * 3600 + parseInt(parts[1]) * 60 + (parts[2] ? parseInt(parts[2]) : 0);
        }
    } catch (e) { console.error(e); }
    return null;
}

function getStatus(item) {
    const close = timeToSeconds(item.betClose);
    const res = timeToSeconds(item.result);
    if (close === null || res === null) return 'unknown';
    const now = new Date();
    const current = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    if (current < close) return 'waiting';
    if (current >= close && current <= res) return 'active';
    return 'closed';
}

function getRemainingTime(item) {
    const status = getStatus(item);
    const close = timeToSeconds(item.betClose);
    const res = timeToSeconds(item.result);
    const now = new Date();
    const current = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();

    if (close === null || res === null) return '-';

    function format(sec) {
        const h = Math.floor(sec / 3600);
        const m = Math.floor((sec % 3600) / 60);
        const s = sec % 60;
        return h > 0 ? `${h}h ${m}m ${s}s` : `${m}m ${s}s`;
    }

    if (status === 'waiting') return format(close - current);
    if (status === 'active') return format(res - current);
    return 'Selesai';
}

// -- UI Update Functions --
function renderTable() {
    const tbody = document.getElementById('table-body');
    if (!tbody) return;

    let filtered = lotteryData.filter(item => {
        const matchShift = currentShift === 'all' || item.shift === currentShift;
        const matchStatus = currentStatusFilter === 'all' || getStatus(item) === currentStatusFilter;
        const matchSearch = item.nama.toLowerCase().includes(currentSearchTerm.toLowerCase());
        return matchShift && matchStatus && matchSearch;
    });

    tbody.innerHTML = '';
    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; padding: 40px; color: #94a3b8;">Tidak ada data ditemukan</td></tr>`;
    } else {
        filtered.forEach((item, index) => {
            const status = getStatus(item);
            const remaining = getRemainingTime(item);

            const badges = {
                waiting: 'status-waiting',
                active: 'status-active',
                closed: 'status-closed'
            };
            const labels = {
                waiting: 'Menunggu',
                active: 'Aktif',
                closed: 'Selesai'
            };

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${index + 1}</td>
                <td><strong>${item.nama}</strong></td>
                <td>${item.betClose || '-'}</td>
                <td>${item.result || '-'}</td>
                <td><span class="status-badge ${badges[status] || badges.closed}">${labels[status] || '-'}</span></td>
                <td>${remaining}</td>
                <td>
                    ${item.linkResmi ? `<a href="${item.linkResmi}" target="_blank" class="link-btn blue"><i class="fas fa-external-link-alt"></i> Buka</a>` : '-'}
                </td>
                <td>
                    <div class="link-container">
                        ${item.linkMerah ? `<a href="${item.linkMerah}" target="_blank" class="link-btn red"><i class="fas fa-link"></i> Merah</a>` : ''}
                        ${item.linkBiru ? `<a href="${item.linkBiru}" target="_blank" class="link-btn blue"><i class="fas fa-link"></i> Biru</a>` : ''}
                    </div>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    const showingCount = document.getElementById('showing-count');
    const totalItems = document.getElementById('total-items');
    if (showingCount) showingCount.textContent = filtered.length;
    if (totalItems) totalItems.textContent = lotteryData.length;
}

function updatePanelStats() {
    const panels = ['all', 'SHIFT MALAM', 'SHIFT PAGI', 'SHIFT SORE'];
    panels.forEach(id => {
        const el = document.querySelector(`.shift-panel[data-shift="${id}"]`);
        if (!el) return;

        const data = id === 'all' ? lotteryData : lotteryData.filter(i => i.shift === id);
        const active = data.filter(i => getStatus(i) === 'active').length;
        const waiting = data.filter(i => getStatus(i) === 'waiting').length;

        const countEl = el.querySelector('.panel-count');
        if (countEl) countEl.textContent = data.length;

        const stats = el.querySelectorAll('.stat-value');
        if (stats.length >= 2) {
            stats[0].textContent = waiting;
            stats[1].textContent = active;
        }
    });

    const activeFooter = document.getElementById('active-connections');
    if (activeFooter) activeFooter.textContent = lotteryData.filter(i => getStatus(i) === 'active').length;

    const updateTimeEl = document.getElementById('last-updated-time');
    if (updateTimeEl) updateTimeEl.textContent = new Date().toLocaleTimeString('id-ID');
}

function updateTime() {
    const now = new Date();
    const timeEl = document.getElementById('current-time');
    const dateEl = document.getElementById('current-date');
    if (timeEl) timeEl.textContent = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: 'Asia/Jakarta' });
    if (dateEl) dateEl.textContent = now.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Asia/Jakarta' });
}

// -- Background Management --
function applyBackground(type, value) {
    const body = document.body;
    if (type === 'default') {
        body.style.background = '';
        body.style.backgroundImage = '';
    } else if (type === 'custom') {
        body.style.backgroundImage = value;
        body.style.backgroundSize = 'cover';
        body.style.backgroundPosition = 'center';
    } else {
        body.style.background = value;
        body.style.backgroundSize = 'cover';
    }
    localStorage.setItem('dashboard-bg-type', type);
    localStorage.setItem('dashboard-bg-value', value);
}

function loadSavedBG() {
    const type = localStorage.getItem('dashboard-bg-type');
    const value = localStorage.getItem('dashboard-bg-value');
    const opacity = localStorage.getItem('dashboard-bg-opacity');
    const overlay = document.getElementById('bg-overlay');
    const opacityInput = document.getElementById('bg-opacity');

    if (type && value) {
        applyBackground(type, value);
        document.querySelectorAll('.bg-preset').forEach(p => {
            p.classList.toggle('active', p.getAttribute('data-bg') === type);
        });
    }
    if (opacity && overlay) {
        overlay.style.background = `rgba(15, 23, 42, ${opacity / 100})`;
        if (opacityInput) opacityInput.value = opacity;
    }
}

// -- Initialization & Events --
function setupListeners() {
    // Shift Panels
    document.querySelectorAll('.shift-panel').forEach(p => {
        p.addEventListener('click', () => {
            currentShift = p.getAttribute('data-shift');
            document.querySelectorAll('.shift-panel').forEach(x => x.classList.remove('active'));
            p.classList.add('active');

            const display = document.getElementById('current-shift-display');
            const title = document.getElementById('table-title');
            const names = { all: 'Semua Shift', 'SHIFT MALAM': 'Shift Malam', 'SHIFT PAGI': 'Shift Pagi', 'SHIFT SORE': 'Shift Sore' };
            if (display) display.textContent = names[currentShift] || currentShift;
            if (title) title.textContent = `DATA PASARAN TOGEL - ${names[currentShift]?.toUpperCase() || 'SEMUA'}`;

            renderTable();
        });
    });

    // Filters
    const search = document.getElementById('search-input');
    if (search) search.addEventListener('input', e => { currentSearchTerm = e.target.value; renderTable(); });

    const status = document.getElementById('status-filter');
    if (status) status.addEventListener('change', e => { currentStatusFilter = e.target.value; renderTable(); });

    const refresh = document.getElementById('refresh-btn');
    if (refresh) refresh.addEventListener('click', () => { refreshData(); });

    // BG Panel
    const toggle = document.getElementById('bg-settings-toggle');
    const panel = document.getElementById('bg-panel');
    const close = document.getElementById('close-bg-panel');
    const overlay = document.getElementById('modal-overlay');

    const show = () => { panel.classList.add('active'); overlay.classList.add('active'); };
    const hide = () => { panel.classList.remove('active'); overlay.classList.remove('active'); };

    if (toggle) toggle.addEventListener('click', show);
    if (close) close.addEventListener('click', hide);
    if (overlay) overlay.addEventListener('click', hide);

    document.querySelectorAll('.bg-preset').forEach(p => {
        p.addEventListener('click', () => {
            document.querySelectorAll('.bg-preset').forEach(x => x.classList.remove('active'));
            p.classList.add('active');
            applyBackground(p.getAttribute('data-bg'), p.style.background);
        });
    });

    const applyUrl = document.getElementById('apply-bg-url');
    const urlInput = document.getElementById('bg-url-input');
    if (applyUrl && urlInput) applyUrl.addEventListener('click', () => {
        const val = urlInput.value.trim();
        if (val) applyBackground('custom', `url('${val}')`);
    });

    const opac = document.getElementById('bg-opacity');
    const bgOver = document.getElementById('bg-overlay');
    if (opac && bgOver) opac.addEventListener('input', e => {
        const v = e.target.value;
        bgOver.style.background = `rgba(15, 23, 42, ${v / 100})`;
        localStorage.setItem('dashboard-bg-opacity', v);
    });

    const reset = document.getElementById('reset-bg');
    if (reset) reset.addEventListener('click', () => {
        localStorage.clear();
        location.reload();
    });
}

function refreshData() {
    const btn = document.getElementById('refresh-btn');
    if (btn) btn.classList.add('refreshing');

    updateTime();
    updatePanelStats();
    renderTable();

    if (btn) {
        setTimeout(() => {
            btn.classList.remove('refreshing');
        }, 600);
    }
}

function init() {
    lotteryData = processData(rawData);
    updateTime();
    setupListeners();
    updatePanelStats();
    renderTable();
    loadSavedBG();

    setInterval(updateTime, 1000);
    setInterval(refreshData, 15000);
}

document.addEventListener('DOMContentLoaded', init);
