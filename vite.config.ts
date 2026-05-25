import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

// ==========================================
// MOCK QUANT TRADING TERM DATABASE STATE
// ==========================================
let activeAccountId = "acc_main";

const mockAccounts = {
  "acc_main": {
    "balance": 150.50,
    "initial_balance": 100.0,
    "leverage": 10,
    "today_pnl": 12.50,
    "total_pnl": 85.30,
    "win_rate": 62.5,
    "total_trades": 48
  },
  "acc_sub1": {
    "balance": 284.10,
    "initial_balance": 200.0,
    "leverage": 5,
    "today_pnl": -4.20,
    "total_pnl": 84.10,
    "win_rate": 58.3,
    "total_trades": 36
  }
};

const mockTrades = {
  "acc_main": {
    short_open: [
      {
        "symbol": "PEPE/USDT",
        "direction": "SHORT",
        "entry_price": 0.0000120,
        "current_price": 0.0000110,
        "stake": 30.0,
        "stake_remaining": 15.0,
        "leverage": 10,
        "tp1_triggered": true,
        "tp1_locked_pnl": 5.20,
        "take_profit_1": 0.0000114,
        "take_profit_2": 0.0000110,
        "hard_stop_price": 0.0000126,
        "trail_stop_price": 0.0000120,
        "best_pnl_pct": 8.33,
        "opened_at": "2026-05-25T10:30:00Z",
        "exchange": "binance",
        "protect_stage": "stage2",
        "protect_stop_algo_id": "123456",
        "protect_tp_algo_id": "789012"
      },
      {
        "symbol": "BONK/USDT",
        "direction": "SHORT",
        "entry_price": 0.0000220,
        "current_price": 0.0000215,
        "stake": 30.0,
        "stake_remaining": 30.0,
        "leverage": 10,
        "tp1_triggered": false,
        "tp1_locked_pnl": 0.0,
        "take_profit_1": 0.0000209,
        "take_profit_2": 0.0000201,
        "hard_stop_price": 0.0000231,
        "trail_stop_price": null,
        "best_pnl_pct": 2.27,
        "opened_at": "2026-05-25T12:15:00Z",
        "exchange": "binance",
        "protect_stage": "stage1",
        "protect_stop_algo_id": "123499",
        "protect_tp_algo_id": "789025"
      }
    ],
    short_closed: [
      {
        "symbol": "PEPE/USDT",
        "direction": "SHORT",
        "entry_price": 0.0000135,
        "exit_price": 0.0000121,
        "stake": 30,
        "leverage": 10,
        "pnl": 31.10,
        "pnl_pct": 10.37,
        "opened_at": "2026-05-24T18:00:00Z",
        "closed_at": "2026-05-24T22:30:00Z",
        "protect_stage": "stage2_complete"
      },
      {
        "symbol": "DOGE/USDT",
        "direction": "SHORT",
        "entry_price": 0.152000,
        "exit_price": 0.145000,
        "stake": 20,
        "leverage": 10,
        "pnl": 9.20,
        "pnl_pct": 4.60,
        "opened_at": "2026-05-24T09:00:00Z",
        "closed_at": "2026-05-24T11:45:00Z",
        "protect_stage": "tp1_breakeven"
      }
    ],
    long_open: [
      {
        "symbol": "WIF/USDT",
        "direction": "LONG",
        "entry_price": 2.4000,
        "current_price": 2.4500,
        "stake": 15.0,
        "stake_remaining": 15.0,
        "leverage": 1,
        "tp1_triggered": false,
        "tp1_locked_pnl": 0.0,
        "take_profit_1": 2.5500,
        "take_profit_2": 2.7000,
        "hard_stop_price": 2.2800,
        "trail_stop_price": null,
        "best_pnl_pct": 2.08,
        "opened_at": "2026-05-25T11:00:00Z",
        "exchange": "binance",
        "protect_stage": "stage1",
        "protect_stop_algo_id": "456123",
        "protect_tp_algo_id": "901234"
      }
    ],
    long_closed: [
      {
        "symbol": "BOME/USDT",
        "direction": "LONG",
        "entry_price": 0.01250,
        "exit_price": 0.01320,
        "stake": 15,
        "leverage": 1,
        "pnl": 0.84,
        "pnl_pct": 5.60,
        "opened_at": "2026-05-24T14:00:00Z",
        "closed_at": "2026-05-24T17:15:00Z",
        "protect_stage": "tp1_complete"
      }
    ]
  },
  "acc_sub1": {
    short_open: [],
    short_closed: [
      {
        "symbol": "SHIB/USDT",
        "direction": "SHORT",
        "entry_price": 0.000025,
        "exit_price": 0.000023,
        "stake": 50,
        "leverage": 5,
        "pnl": 20.00,
        "pnl_pct": 8.00,
        "opened_at": "2026-05-24T10:00:00Z",
        "closed_at": "2026-05-24T16:00:00Z",
        "protect_stage": "tp2_complete"
      }
    ],
    long_open: [
      {
        "symbol": "PEPE/USDT",
        "direction": "LONG",
        "entry_price": 0.0000110,
        "current_price": 0.0000108,
        "stake": 40.0,
        "stake_remaining": 40.0,
        "leverage": 5,
        "tp1_triggered": false,
        "tp1_locked_pnl": 0.0,
        "take_profit_1": 0.0000118,
        "take_profit_2": 0.0000125,
        "hard_stop_price": 0.0000104,
        "trail_stop_price": null,
        "best_pnl_pct": 0.0,
        "opened_at": "2026-05-25T08:00:00Z",
        "exchange": "binance",
        "protect_stage": "stage1",
        "protect_stop_algo_id": "555123",
        "protect_tp_algo_id": "555777"
      }
    ],
    long_closed: []
  }
};

const mockCandidates = [
  { "symbol": "BONK/USDT", "rsi_1d": 82, "pct24h": 15.3, "oi_change": 35, "yao_score": 3.8, "triggered": false },
  { "symbol": "PEPE/USDT", "rsi_1d": 85, "pct24h": 18.2, "oi_change": 42, "yao_score": 4.2, "triggered": true },
  { "symbol": "SHIB/USDT", "rsi_1d": 72, "pct24h": 8.4, "oi_change": 18, "yao_score": 2.1, "triggered": false },
  { "symbol": "DOGE/USDT", "rsi_1d": 45, "pct24h": 0.8, "oi_change": -4, "yao_score": 0.4, "triggered": false }
];

const mockLongCandidates = [
  { "symbol": "WIF/USDT", "price": 2.45, "anomaly_score": 5, "anomaly_details": "Vol SM OI", "vol_ratio": 3.2, "triggered": true, "breakout_ready": true },
  { "symbol": "BOME/USDT", "price": 0.0132, "anomaly_score": 3, "anomaly_details": "Breakout", "vol_ratio": 1.8, "triggered": false, "breakout_ready": true }
];

const mockEvents = [
  { "type": "open", "timestamp": "2026-05-25T12:15:00Z", "message": "程序核心触发：高位强超买做空保护单建立完成，极速 10x 逐仓介入。", "symbol": "BONK/USDT" },
  { "type": "open", "timestamp": "2026-05-25T11:00:00Z", "message": "程序部分触底突破：实盘做多跟注进场，仓位激活 1x 经典基础底蕴仓。", "symbol": "WIF/USDT" },
  { "type": "close", "timestamp": "2026-05-24T22:30:00Z", "message": "止盈对冲自动回填：做空保护单在 YAO 高分回归平和平原阶段触发 TP2 主动了结回补，锁定净增利润。", "symbol": "PEPE/USDT" },
  { "type": "pause", "timestamp": "2026-05-24T14:10:00Z", "message": "系统保护级联风控：连续三次遭遇单币爆力防线硬炸阀值，冷盘安全隔离 30 分钟解锁。", "symbol": "DOGE/USDT" }
];

// Random walks simulation thread
setInterval(() => {
  // Walks PEPE
  ["acc_main", "acc_sub1"].forEach(accId => {
    const listShort = mockTrades[accId]?.short_open || [];
    listShort.forEach(t => {
      // Simulate dynamic ticks: drift +/- 0.5%
      const drift = 1 + (Math.random() - 0.5) * 0.0015;
      t.current_price *= drift;
      
      // recalc pnl
      const entry = parseFloat(t.entry_price);
      const curr = parseFloat(t.current_price);
      t.pnl = t.stake_remaining * t.leverage * ((entry - curr) / entry);
      t.best_pnl_pct = Math.max(t.best_pnl_pct || 0, ((entry - curr) / entry) * 100);
    });

    const listLong = mockTrades[accId]?.long_open || [];
    listLong.forEach(t => {
      const drift = 1 + (Math.random() - 0.5) * 0.0015;
      t.current_price *= drift;
      
      const entry = parseFloat(t.entry_price);
      const curr = parseFloat(t.current_price);
      t.pnl = t.stake_remaining * t.leverage * ((curr - entry) / entry);
      t.best_pnl_pct = Math.max(t.best_pnl_pct || 0, ((curr - entry) / entry) * 100);
    });
  });
}, 2000);

// ==========================================
// JINJA2 RENDER MIDDLEWARE ENGINE
// ==========================================
function renderJinja2Page(htmlPath: string): string {
  const content = fs.readFileSync(htmlPath, 'utf-8');
  const extendsMatch = content.match(/{%\s*extends\s*["'](.*?)["']\s*%}/);
  
  let html = content;
  if (extendsMatch) {
    const parentName = extendsMatch[1];
    const parentPath = path.resolve(path.dirname(htmlPath), parentName);
    
    if (fs.existsSync(parentPath)) {
      const parentContent = fs.readFileSync(parentPath, 'utf-8');
      
      // Parse child blocks
      const blockRegex = /{%\s*block\s+(\w+)\s*%}([\s\S]*?){%\s*endblock\s*%}/g;
      const childBlocks: Record<string, string> = {};
      let match;
      while ((match = blockRegex.exec(content)) !== null) {
        childBlocks[match[1]] = match[2];
      }
      
      // Inject blocks into base
      const parentBlockRegex = /{%\s*block\s+(\w+)\s*%}([\s\S]*?){%\s*endblock\s*%}/g;
      html = parentContent.replace(parentBlockRegex, (fullMatch, blockName, defaultContent) => {
        if (childBlocks[blockName] !== undefined) {
          return childBlocks[blockName];
        }
        return defaultContent;
      });
    }
  }
  
  // Resolve url_for links
  html = html.replace(/{{\s*url_for\(\s*["']static["']\s*,\s*filename\s*=\s*["'](.*?)["']\s*\)\s*}}/g, '/static/$1');
  
  // Resolve other simple inline expression (like cache buster query range)
  html = html.replace(/{{\s*range\(\s*\d+\s*,\s*\d+\s*\)\s*\|\s*random\s*}}/g, '888');

  // Strip Jinja markers
  html = html.replace(/{%\s*block\s+\w+\s*%}/g, '');
  html = html.replace(/{%\s*endblock\s*%}/g, '');
  
  return html;
}

export default defineConfig(() => {
  return {
    plugins: [
      react(), 
      tailwindcss(),
      // Custom server-side Flask simulation controller
      {
        name: 'flask-router-simulation-middleware',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            const parsedUrl = new URL(req.url || '', `http://${req.headers.host}`);
            const pathname = parsedUrl.pathname;

            // 1. Serve templates files matching standard paths
            if (pathname === '/') {
              res.setHeader('Content-Type', 'text/html; charset=utf-8');
              res.end(renderJinja2Page(path.resolve(__dirname, 'templates/index.html')));
              return;
            }
            if (pathname === '/weekly-report') {
              res.setHeader('Content-Type', 'text/html; charset=utf-8');
              res.end(renderJinja2Page(path.resolve(__dirname, 'templates/weekly_report.html')));
              return;
            }
            if (pathname === '/batch-backtest') {
              res.setHeader('Content-Type', 'text/html; charset=utf-8');
              res.end(renderJinja2Page(path.resolve(__dirname, 'templates/batch_backtest.html')));
              return;
            }
            if (pathname === '/backtest') {
              res.setHeader('Content-Type', 'text/html; charset=utf-8');
              res.end(renderJinja2Page(path.resolve(__dirname, 'templates/backtest.html')));
              return;
            }
            if (pathname === '/signal-scores') {
              res.setHeader('Content-Type', 'text/html; charset=utf-8');
              res.end(renderJinja2Page(path.resolve(__dirname, 'templates/signal_scores.html')));
              return;
            }

            // 2. Serve static assets with correct MIME headers
            if (pathname.startsWith('/static/')) {
              const localPath = path.resolve(__dirname, pathname.substring(1));
              if (fs.existsSync(localPath)) {
                let ext = path.extname(localPath);
                let mime = 'text/plain';
                if (ext === '.css') mime = 'text/css';
                else if (ext === '.js') mime = 'application/javascript';
                else if (ext === '.json') mime = 'application/json';
                else if (ext === '.png') mime = 'image/png';
                else if (ext === '.svg') mime = 'image/svg+xml';
                
                res.setHeader('Content-Type', mime);
                res.end(fs.readFileSync(localPath));
                return;
              }
            }

            // 3. Serve Mock Quantum JSON APIs (Section 4.1 & 4.2)
            if (pathname === '/api/data') {
              const activeAcc = mockAccounts[activeAccountId];
              const trades = mockTrades[activeAccountId] || { short_open: [], short_closed: [], long_open: [], long_closed: [] };

              // Build aggregate totals
              let short_used = trades.short_open.reduce((acc, current) => acc + parseFloat(current.stake_remaining), 0);
              let long_used = trades.long_open.reduce((acc, current) => acc + parseFloat(current.stake_remaining), 0);
              let total_used = short_used + long_used;
              let available = 75 - total_used;

              // Build real-time response payload
              const payload = {
                "account": {
                  "balance": activeAcc.balance + (trades.short_open.reduce((acc, t) => acc + parseFloat(t.pnl || 0), 0) + trades.long_open.reduce((acc, t) => acc + parseFloat(t.pnl || 0), 0)),
                  "initial_balance": activeAcc.initial_balance,
                  "leverage": activeAcc.leverage,
                  "today_pnl": activeAcc.today_pnl,
                  "total_pnl": activeAcc.total_pnl,
                  "win_rate": activeAcc.win_rate,
                  "total_trades": activeAcc.total_trades
                },
                "short_trades": {
                  "open": trades.short_open,
                  "closed": trades.short_closed,
                  "today_pnl": 8.50,
                  "total_pnl": 65.00
                },
                "long_trades": {
                  "open": trades.long_open,
                  "closed": trades.long_closed,
                  "today_pnl": 4.0,
                  "total_pnl": 20.30
                },
                "candidates": mockCandidates,
                "long_candidates": mockLongCandidates,
                "risk": { 
                  "daily_loss": 12.50, 
                  "daily_trades_opened": 2, 
                  "consecutive_losses": 1, 
                  "paused_until": null, 
                  "total_open_stake": total_used 
                },
                "pool": { 
                  "max_position": 75.0, 
                  "short_used": short_used, 
                  "long_used": long_used, 
                  "total_used": total_used, 
                  "available": available, 
                  "used_pct": (total_used / 75.0) * 100, 
                  "compound_stake": 35.0 
                },
                "pnl_chart": { 
                  "dates": ["2026-05-20", "2026-05-21", "2026-05-22", "2026-05-23", "2026-05-24", "2026-05-25"], 
                  "daily_pnl": [5.2, 8.4, -3.1, 15.6, 6.8, 12.5], 
                  "cumulative": [5.2, 13.6, 10.5, 26.1, 32.9, 45.4] 
                },
                "config": { 
                  "tp1_pct": 5.0, 
                  "tp2_pct": 8.0, 
                  "hard_stop_pct": 5.0, 
                  "trail_activate_pct": 3.0, 
                  "max_hold_days": 1, 
                  "max_daily_loss": 30, 
                  "max_daily_trades": 3 
                },
                "yesterday_pnl": 6.80,
                "risk_history": [0, 5, 0, 12, 0, 0, 3],
                "risk_last_pause": null,
                "account_id": activeAccountId,
                "timestamp": new Date().toISOString()
              };

              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(payload));
              return;
            }

            if (pathname === '/api/events') {
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(mockEvents));
              return;
            }

            if (pathname === '/api/accounts/overview') {
              // Add togglable flags
              const list = Object.values(mockAccounts).map(acc => ({
                ...acc,
                is_active: acc.id === activeAccountId,
                name: acc.id === "acc_main" ? "主要影子套保 #1" : "实盘多单套期 #2"
              }));
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(list));
              return;
            }

            // Route to swap accounts
            if (pathname === '/api/accounts/switch') {
              const queryId = parsedUrl.searchParams.get('id');
              if (queryId && mockAccounts[queryId]) {
                activeAccountId = queryId;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ success: true, active_account_id: activeAccountId }));
                return;
              }
            }

            if (pathname.includes('/api/metrics/execution')) {
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({
                "success_rate": 100,
                "total_executed": 384,
                "errors": []
              }));
              return;
            }

            if (pathname.includes('/api/pnl/compare')) {
              // Generate dates and returns
              const acc = parsedUrl.searchParams.get('account_id') || activeAccountId;
              const shadow_curve = acc === 'acc_main' ? [0, 12.1, 24.5, 38.6, 52.4, 65.0] : [0, 8.4, 18.2, 28.5, 38.4, 44.1];
              const real_curve = acc === 'acc_main' ? [0, 5.3, 10.1, -2.4, 8.2, 20.30] : [0, 12.5, 22.8, 32.1, 35.4, 40.0];

              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({
                "dates": ["05-20", "05-21", "05-22", "05-23", "05-24", "05-25"],
                "shadow_pnl": shadow_curve,
                "real_pnl": real_curve
              }));
              return;
            }

            next();
          });
        }
      }
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
