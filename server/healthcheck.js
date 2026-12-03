'use strict';
fetch('http://127.0.0.1:' + (process.env.PORT || 8080) + '/healthz')
    .then(function (r) { process.exit(r.ok ? 0 : 1); }, function () { process.exit(1); });
