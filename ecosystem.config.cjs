module.exports = {
  apps: [
    {
      name: "devunity-api",
      script: "apps/api/dist/server.js",
      instances: "max",
      exec_mode: "cluster",
      env: {
        NODE_ENV: "production",
      },
    },
  ],
};
