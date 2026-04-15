
import Store from "@/store/store.js";
let store, user, navigations = [];
store = Store;
user = store.getters.GET_USER;



if(user && user.user_roles.length > 0 && user.user_roles.includes('CHED RO ADMIN') || user.user_roles.includes('SUC ADMIN')){
  navigations = [
    {
      icon: "mdi mdi-town-hall",
      title: "Institution Profile",
      to: "/institution/profile",
    },
    // {
    //   icon: "mdi mdi-view-dashboard",
    //   title: "Dashboard",
    //   to: "/admin/dashboard",
    // },
    {
      title: "Users",
      icon: "mdi mdi-account-group",
      to: "/admin/user/accounts",
    },
  ]
}

else{
  navigations = [
    {
      icon: "mdi mdi-town-hall",
      title: "Institution Profile",
      to: "/institution/profile",
    },
    // {
    //   icon: "mdi mdi-view-dashboard",
    //   title: "Dashboard",
    //   to: "/admin/dashboard",
    // },
    {
      icon: "mdi mdi-file-document-multiple",
      title: "Guidelines",
      to: "/Guidelines",
    },
    {
      icon: "mdi mdi-format-list-bulleted-square",
      title: "Questionnaire",
      to: "/temp/form",
    }
  ]
}

export default navigations;