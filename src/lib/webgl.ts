/**
 * Shared WebGL capability & software-renderer detection utility.
 * Probes the GPU renderer string once without leaving dangling contexts.
 */

export interface WebGLInfo {
  supported: boolean;
  isSoftwareGl: boolean;
}

let cachedInfo: WebGLInfo | null = null;

export function detectWebGL(): WebGLInfo {
  if (cachedInfo) return cachedInfo;
  if (typeof document === 'undefined') {
    return { supported: false, isSoftwareGl: false };
  }

  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      cachedInfo = { supported: false, isSoftwareGl: false };
      return cachedInfo;
    }

    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();

    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    cachedInfo = { supported: true, isSoftwareGl };
    return cachedInfo;
  } catch {
    cachedInfo = { supported: false, isSoftwareGl: false };
    return cachedInfo;
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
