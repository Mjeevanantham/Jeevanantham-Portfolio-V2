// k6 load test for /api/contact. Run: k6 run tests/load/contactForm.js
// Optionally set BASE_URL: k6 run -e BASE_URL=https://jeevanantham.site tests/load/contactForm.js
import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:4321';

export const options = {
  scenarios: {
    burst: {
      executor: 'per-vu-iterations',
      vus: 5,
      iterations: 10,
      maxDuration: '30s',
      startTime: '0s',
    },
    sustained: {
      executor: 'constant-vus',
      vus: 2,
      duration: '20s',
      startTime: '35s',
    },
  },
};

export default function () {
  const payload = JSON.stringify({
    name: 'Load Test',
    email: 'load@example.com',
    message: 'k6 load test message',
  });
  const res = http.post(`${BASE_URL}/api/contact`, payload, {
    headers: { 'Content-Type': 'application/json' },
  });
  check(res, { 'status is 200 or 429': (r) => r.status === 200 || r.status === 429 });
  sleep(1);
}
