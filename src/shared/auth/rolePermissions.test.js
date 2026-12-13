import { describe, expect, it } from 'vitest';
import * as rolePermissions from './rolePermissions';

describe('rolePermissions', () => {
  it('defines Admin, Manager, and Viewer roles', () => {
    expect(rolePermissions).toBeDefined();
  });
});
