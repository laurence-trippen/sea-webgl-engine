import Bindable from "../core/Bindable.interface";

export default class Shader implements Bindable {

  private programHandle: WebGLProgram | null;

  private readonly attribLocationCache = new Map<string, number>();

  constructor(
    private readonly gl: WebGLRenderingContext,
    vertexSource: string, 
    fragmentSource: string,
  ) {
    const vertexShader = Shader.createShader(gl, gl.VERTEX_SHADER, vertexSource);
    console.log(vertexShader);

    const fragmentShader = Shader.createShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
    console.log(fragmentShader);

    if (!vertexShader || !fragmentShader) {
      throw new Error("Sea-Engine: Something went wrong during shader creation. Check logs!");
    }

    this.programHandle = Shader.linkProgram(gl, vertexShader, fragmentShader);

    if (!this.programHandle) {
      throw new Error("Sea-Engine: Something went wrong during program creation. Check logs!");
    }
  }

  public bind(): void {
    this.gl.useProgram(this.programHandle);
  }

  public unbind(): void {
    this.gl.useProgram(0);
  }

  public getAttribLocation(name: string): number {
    if (!this.programHandle) {
      throw new Error("Sea-Engine: Called getAttribLocation on invalid shader program!");
    }

    if (this.attribLocationCache.has(name)) {
      return this.attribLocationCache.get(name)!;
    }

    // TODO: Location could be invalid please check!
    const location = this.gl.getAttribLocation(this.programHandle, name);

    this.attribLocationCache.set(name, location);

    return location;
  }

  private static createShader(
    gl: WebGLRenderingContext,
    shaderType: number, 
    source: string
  ): WebGLShader | null {
    const shader = gl.createShader(shaderType);

    if (!shader) {
      console.error("Sea-Engine: Couldn't create shader!");
      return null;
    }

    gl.shaderSource(shader, source);
    gl.compileShader(shader);

    const success = gl.getShaderParameter(shader, gl.COMPILE_STATUS);

    console.log("Shader Compile Status: ", success);
    console.log(gl.getShaderInfoLog(shader));

    return shader;
  }

  private static linkProgram(
    gl: WebGLRenderingContext,
    vertexShader: WebGLShader,
    fragmentShader: WebGLShader,
  ): WebGLProgram | null {
    const program = gl.createProgram();

    if (!program) {
      console.error("Sea-Engine: Couldn't create program!");
      return null;
    }

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);

    gl.linkProgram(program);

    const success = gl.getProgramParameter(program, gl.LINK_STATUS);

    console.log(gl.getProgramInfoLog(program));

    if (!success) {
      gl.deleteProgram(program);
      return null;
    }

    return program;
  }

  get getProgramHandle(): WebGLProgram | null {
    return this.programHandle;
  }
}
