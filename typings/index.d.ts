/// <reference path="./types/index.d.ts" />

interface IUserInfo {
  avatarUrl: string
  nickName: string
}

interface IAppOption {
  globalData: {
    userInfo: IUserInfo | null
    isLoggedIn: boolean
    token: string | null
  }
  checkLoginStatus(): void
  logout(): void
}

interface CustomTabBar {
  setData(data: { selected: number }): void
}

declare namespace WechatMiniprogram {
  namespace Page {
    interface InstanceProperties {
      getTabBar(): CustomTabBar | undefined
    }
  }
}
