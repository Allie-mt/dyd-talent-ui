interface StorageData<T = any> {
  data: T;
  expiredAt?: number;
}

const myLocalStorage = {
  setData<T = any>(key: string, value: T, expiredMinutes?: number): void {
    const item: StorageData<T> = { data: value };
    if (expiredMinutes) {
      item.expiredAt = Date.now() + expiredMinutes * 60 * 1000;
    }
    localStorage.setItem(key, JSON.stringify(item));
  },

  getData<T = any>(key: string): T | string {
    try {
      const itemValue = localStorage.getItem(key);
      if (itemValue === null) {
        return "";
      }
      const dataObj: StorageData<T> = JSON.parse(itemValue);
      if (dataObj.expiredAt && Date.now() > dataObj.expiredAt) {
        this.removeData(key);
        return "";
      }
      return dataObj.data;
    } catch {
      return "";
    }
  },

  removeData(key: string): void {
    localStorage.removeItem(key);
  },

  getLocalToken(): string {
    return this.getData<string>("access_token");
  },

  setLocalToken(token: string): void {
    this.setData("access_token", token, 30 * 24 * 60);
  },

  getRefreshToken(): string {
    return this.getData<string>("refresh_token");
  },

  setRefreshToken(token: string): void {
    this.setData("refresh_token", token, 30 * 24 * 60);
  },

  getLocalAvatar(): string {
    return this.getData<string>("avatar");
  },

  setLocalAvatar(avatar: string): void {
    this.setData("avatar", avatar, 30 * 24 * 60);
  },

  removeAll(): void {
    this.removeData("refresh_token");
    this.removeData("access_token");
    this.removeData("avatar");
  },
};

export default myLocalStorage;
