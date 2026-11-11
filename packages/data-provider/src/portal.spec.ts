import {
  portalAppInputSchema,
  portalAppPatchSchema,
  portalGroupInputSchema,
  portalGroupPatchSchema,
} from './portal';

describe('portal create and patch validation', () => {
  it('defaults missing create fields', () => {
    expect(portalGroupInputSchema.parse({ name: 'Ops' })).toEqual({
      name: 'Ops', iconRef: 'app', sortOrder: 0, enabled: true,
    });
    expect(portalAppInputSchema.parse({
      name: 'Reports', groupId: 'ops', url: 'https://example.test', iconType: 'preset',
    })).toMatchObject({ description: '', iconRef: 'app', sortOrder: 0, enabled: true });
  });

  it('leaves omitted fields unchanged in both patch schemas', () => {
    expect(portalGroupPatchSchema.parse({ name: 'Renamed' })).toEqual({ name: 'Renamed' });
    expect(portalAppPatchSchema.parse({ enabled: false })).toEqual({ enabled: false });
    expect(portalGroupPatchSchema.safeParse({}).success).toBe(false);
    expect(portalAppPatchSchema.safeParse({}).success).toBe(false);
  });
});
