import Store from "@/store/store.js";
const store = Store;



let user = store.getters.GET_USER;
let user_roles = [];
let menus = [];
if(user && user.roles && user.roles.length){
  user_roles = user.roles.map((val) => val.name);
}


if(user_roles.includes('CHED RO ADMIN')){

  menus = [
    { header: "Dashboard" },
    {
      icon: "mdi-gauge",
      title: "Dashboard",
      to: "/admin/dashboard",
      key: Math.random().toString()
    },
    { header: "Guidelines" },
    {
      icon: "mdi-file-document-multiple",
      title: "Guidelines",
      to: "/Guidelines",
    },
    {
      header: "Management",
    },
    {
      title: "Users",
      icon: "mdi-account-group",
      to: "/admin/user/accounts",
    },
  ];
}

else{
  menus = [
    { header: "Dashboard" },
    {
      icon: "mdi-gauge",
      title: "Dashboard",
      to: "/admin/dashboard",
      key: Math.random().toString()
    },
    { header: "Questionnaire" },
    {
      icon: "mdi mdi-format-list-bulleted-square",
      title: "Questionnaire",
      to: "/temp/form",
    },
    { header: "Institution Profile" },
    {
      icon: "mdi mdi-town-hall",
      title: "Institution Profile",
      to: "/admin/institution/profile",
    },
    { header: "Guidelines" },
    {
      icon: "mdi-file-document-multiple",
      title: "Guidelines",
      to: "/Guidelines",
    },
    {
      header: "Management",
    },
    {
      title: "Users",
      icon: "mdi-account-group",
      to: "/admin/user/accounts",
    },
  ];
}




export default menus;
