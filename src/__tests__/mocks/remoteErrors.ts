export const remoteTestState = {
  failVueRolesPanel: false,
  failAngularProjectsMount: false,
}

export const remoteLifecycleState = {
  vueMountCount: 0,
  vueUpdateCalls: [] as Array<'EN' | 'DE'>,
  vueUnmountCount: 0,
  angularMountCount: 0,
  angularSetLanguageCalls: [] as Array<'EN' | 'DE'>,
  angularUnmountCount: 0,
}

export function resetRemoteTestState() {
  remoteTestState.failVueRolesPanel = false
  remoteTestState.failAngularProjectsMount = false
  remoteLifecycleState.vueMountCount = 0
  remoteLifecycleState.vueUpdateCalls = []
  remoteLifecycleState.vueUnmountCount = 0
  remoteLifecycleState.angularMountCount = 0
  remoteLifecycleState.angularSetLanguageCalls = []
  remoteLifecycleState.angularUnmountCount = 0
}
