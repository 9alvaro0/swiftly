import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const accessSecretVersion = vi.hoisted(() => vi.fn());

vi.mock('@google-cloud/secret-manager', () => ({
    SecretManagerServiceClient: class {
        accessSecretVersion = accessSecretVersion;
    },
}));

import { getFirebaseCredentials, getSecret } from '../secret-manager';

describe('secret-manager', () => {
    beforeEach(() => {
        vi.stubEnv('FIREBASE_PROJECT_ID', 'my-project\n');
        vi.stubEnv('FIREBASE_CLIENT_EMAIL', 'sa@my-project.iam.gserviceaccount.com\n');
        vi.stubEnv('FIREBASE_PRIVATE_KEY', '-----BEGIN-----\\nabc\\n-----END-----\\n\n');
        vi.spyOn(console, 'error').mockImplementation(() => {});
        vi.spyOn(console, 'warn').mockImplementation(() => {});
    });

    afterEach(() => {
        vi.unstubAllEnvs();
        vi.restoreAllMocks();
        accessSecretVersion.mockReset();
    });

    it('builds the resource name without the trailing newline and trims the payload', async () => {
        accessSecretVersion.mockResolvedValue([{ payload: { data: Buffer.from('value\n') } }]);

        await expect(getSecret('SOME_SECRET')).resolves.toBe('value');
        expect(accessSecretVersion).toHaveBeenCalledWith({
            name: 'projects/my-project/secrets/SOME_SECRET/versions/latest',
        });
    });

    it('trims the environment fallback when Secret Manager is unavailable', async () => {
        accessSecretVersion.mockRejectedValue(new Error('PERMISSION_DENIED'));

        await expect(getFirebaseCredentials()).resolves.toEqual({
            projectId: 'my-project',
            clientEmail: 'sa@my-project.iam.gserviceaccount.com',
            privateKey: '-----BEGIN-----\nabc\n-----END-----\n',
        });
    });
});
