module.exports = {
  apps: [{
    name: 'buysell_web_client',
    script: 'server.js',
    cwd: '/home/tdcatalog/public_html/buysell/buysell_web_client',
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
