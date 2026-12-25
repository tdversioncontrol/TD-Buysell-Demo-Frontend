module.exports = {
  apps: [{
    name: 'buysell-web',
    script: 'server.js',
    cwd: '/home/tdcatalog/public_html/buysell/buysell_web_demo',
    instances: 1,
    exec_mode: 'fork',
    autorestart: true,
    watch: false,
    env: {
      NODE_ENV: 'production',
      PORT: 8004
    }
  }]
};
