import { RouteRecordRaw } from 'vue-router';

export interface MenuItem extends RouteRecordRaw {
  roles?: string[];
  children?: MenuItem[];
  icon?: string;
  hidden?: boolean;
}
