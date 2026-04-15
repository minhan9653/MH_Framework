import React, { useMemo, useState } from 'react';
import { ApiError, Button, DashboardLayout, Panel, PanelRow, createApiExecutor } from 'Core';
import { samplePageApi } from '../apis/sample.api';

export default function SamplePage(): JSX.Element {
  const executeApi = useMemo(() => createApiExecutor({ baseUrl: '/api' }), []);

  const [running, setRunning] = useState(false);
  const [resultMessage, setResultMessage] = useState('Not executed yet.');

  const runApiExample = async () => {
    setRunning(true);

    try {
      await executeApi(samplePageApi.getUsers);
      setResultMessage('API call completed: GET /api/users');
    } catch (error: unknown) {
      if (error instanceof ApiError) {
        setResultMessage(`API call failed: ${error.message} (status: ${error.status ?? 0})`);
      } else {
        setResultMessage('API call failed with unknown error.');
      }
    } finally {
      setRunning(false);
    }
  };

  return (
    <DashboardLayout style={{ height: '100%' }}>
      <div style={{ height: '100%', padding: 16, boxSizing: 'border-box' }}>
        <PanelRow columns="2" gap={16}>
          <Panel title="Layout Sample">
            <p style={{ marginTop: 0 }}>
              This sample shows how to compose a page with <code>DashboardLayout</code>, <code>PanelRow</code>, and <code>Panel</code> from the Core API.
            </p>
            <p style={{ marginBottom: 0 }}>
              Keep business logic in hooks/services and keep this composition layer simple.
            </p>
          </Panel>

          <Panel
            title="API Core Sample"
            actions={
              <Button size="sm" variant="secondary" loading={running} onClick={runApiExample}>
                Run API Example
              </Button>
            }
            footer={<span>{resultMessage}</span>}
          >
            <p style={{ marginTop: 0 }}>
              The button uses <code>createApiExecutor</code> and a typed API definition from <code>samples/page-sample/apis</code>.
            </p>
            <p style={{ marginBottom: 0 }}>
              The playground does not require a real backend. Failures are expected and surfaced as a user-readable message.
            </p>
          </Panel>
        </PanelRow>
      </div>
    </DashboardLayout>
  );
}
