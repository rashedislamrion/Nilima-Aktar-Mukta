import http from 'http';
import fs from 'fs';
import path from 'path';

async function runTests() {
  console.log('Starting E2E tests...');
  const baseUrl = 'http://localhost:3000';
  let cookie = '';

  // 2. Log in
  console.log('\\n--- 2. Logging into /admin ---');
  const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password: process.env.ADMIN_PASSWORD || 'mock_password' })
  });
  const loginData = await loginRes.json();
  if (loginData.success) {
    console.log('Login successful.');
    cookie = loginRes.headers.get('set-cookie') || '';
  } else {
    throw new Error('Login failed');
  }

  // 1. Init DB
  console.log('\\n--- 1. Calling init-db ---');
  const initRes = await fetch(`${baseUrl}/api/init-db`, {
    method: 'POST',
    headers: { 'Cookie': cookie }
  });
  const initData = await initRes.json();
  console.log('Init DB Response:', initData);
  if (!initRes.ok) throw new Error('Init DB failed');

  // 3. Add a new portfolio project
  console.log('\\n--- 3. Adding a new portfolio project ---');
  const addProjRes = await fetch(`${baseUrl}/api/projects`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Cookie': cookie },
    body: JSON.stringify({ title: 'Test Project', category: 'Logo Design', image_url: 'https://example.com/image.webp' })
  });
  const projData = await addProjRes.json();
  console.log('Project added:', projData);
  if (!addProjRes.ok) throw new Error('Failed to add project');
  const projectId = projData.id;

  // 4. Check public site
  console.log('\\n--- 4. Checking public site ---');
  const pubProjRes = await fetch(`${baseUrl}/api/projects`);
  const pubProjData = await pubProjRes.json();
  const foundProj = pubProjData.find((p: any) => p.id === projectId);
  if (foundProj) {
    console.log('Project appears on public site correctly.');
  } else {
    throw new Error('Project not found on public site');
  }

  // 5. Submit a test message
  console.log('\\n--- 5. Submitting a test message ---');
  const msgRes = await fetch(`${baseUrl}/api/messages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'E2E Test User', email: 'test@example.com', message: 'This is a test message.' })
  });
  const msgData = await msgRes.json();
  console.log('Message submitted:', msgData);
  if (!msgRes.ok) throw new Error('Failed to submit message');
  const messageId = msgData.id;

  // 6. Check unread messages in admin
  console.log('\\n--- 6. Checking admin messages ---');
  const adminMsgRes = await fetch(`${baseUrl}/api/messages`, {
    headers: { 'Cookie': cookie }
  });
  const adminMsgData = await adminMsgRes.json();
  const foundMsg = adminMsgData.find((m: any) => m.id === messageId);
  if (foundMsg && foundMsg.is_read === false) {
    console.log('Message appears in admin panel and is unread.');
  } else {
    throw new Error('Message not found or is read');
  }
  
  const unreadRes = await fetch(`${baseUrl}/api/messages/unread-count`, {
    headers: { 'Cookie': cookie }
  });
  const unreadData = await unreadRes.json();
  console.log('Unread count:', unreadData.count);

  // 7. Delete test project and test message
  console.log('\\n--- 7. Deleting test items ---');
  const delProjRes = await fetch(`${baseUrl}/api/projects/${projectId}`, {
    method: 'DELETE',
    headers: { 'Cookie': cookie }
  });
  if (delProjRes.ok) console.log('Project deleted.');
  else throw new Error('Failed to delete project');

  const delMsgRes = await fetch(`${baseUrl}/api/messages/${messageId}`, {
    method: 'DELETE',
    headers: { 'Cookie': cookie }
  });
  if (delMsgRes.ok) console.log('Message deleted.');
  else throw new Error('Failed to delete message');

  console.log('\\nAll tests passed successfully!');
}

runTests().catch(console.error);
