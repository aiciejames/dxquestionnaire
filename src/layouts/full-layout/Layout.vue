<template>
  <v-app id="inspire" :class="{ horizontalstyle: setHorizontalLayout }">
    <!-- ---------------------------------- -->
    <!--- Vertical Header part -->
    <!-- ---------------------------------- -->
    <VerticalHeader
      v-if="!setHorizontalLayout"
      v-model="expandOnHover"
    ></VerticalHeader>
    <!-- ---------------------------------- -->
    <!--- Horizontal Header part -->
    <!-- ---------------------------------- -->
    <HorizontalHeader v-else></HorizontalHeader>

    <v-main>
      <v-container fluid class="page-wrapper">
        <router-view />
        <!-- <template v-if="RENDERED_COMPONENT == 'user-accounts-component'">
          <v-btn
            bottom
            color="primary"
            dark
            fab
            fixed
            right
            @click.stop="emitEvent(RENDERED_COMPONENT)"
          >
            <v-icon>mdi-plus</v-icon>
          </v-btn>
        </template> -->
      </v-container>
    </v-main>
    <!-- ---------------------------------- -->
    <!--- Vertical Sidebar  part -->
    <!-- ---------------------------------- -->
    <VerticalSidebar
      v-if="!setHorizontalLayout"
      :expand-on-hover.sync="expandOnHover"
    ></VerticalSidebar>
    <!-- ---------------------------------- -->
    <!-- ---------------------------------- -->
    <!--- Horizontal Sidebar part -->
    <!-- ---------------------------------- -->
    <HorizontalSidebar v-else></HorizontalSidebar>
    <!-- ---------------------------------- -->
    <!-- ---------------------------------- -->
    <!--- Customizer part -->
    <!-- ---------------------------------- -->
    <Customizer v-model="expandOnHover"></Customizer>
    <!-- ---------------------------------- -->
    <!--- Vertical Footer part -->
    <!-- ---------------------------------- -->
    <!-- <Footer v-if="!setHorizontalLayout"></Footer> -->
    <!-- ---------------------------------- -->

    <QuestionLists>
      
    </QuestionLists>
  </v-app>
</template>

<script>
import { EventBus } from '@/event_bus';
import HorizontalHeader from "./horizontal-header/HorizontalHeader";
import VerticalHeader from "./vertical-header/VerticalHeader";
import HorizontalSidebar from "./horizontal-sidebar/HorizontalSidebar";
import VerticalSidebar from "./vertical-sidebar/VerticalSidebar";
import Footer from "./footer/Footer";
import Customizer from "./customizer/Customizer";
import { mapState, mapMutations } from "vuex";
import QuestionLists from './sidenavigation/QuestionLists';
export default {
  name: "Layout",

  components: {
    VerticalHeader,
    VerticalSidebar,
    // Footer,
    Customizer,
    HorizontalHeader,
    HorizontalSidebar,
    QuestionLists
  },

  props: {
    source: String,
  },
  data: () => ({
    expandOnHover: false,
  }),
  computed: {
    ...mapState(["Customizer_drawer", "setHorizontalLayout"]),
    setHorizontalLayout: {
      get() {
        return this.$store.state.setHorizontalLayout;
      },
      set(val) {
        this.$store.commit("SET_LAYOUT", val);
      },
    },
    _USER(){
      return this.$store.getters.GET_USER;
    },
    formData(){
      return this.$store.getters.GET_FORM_DATA;
    },
    IS_AUTHENTICATED(){
      return this.$store.getters.IS_AUTHENTICATED;
    },
    RENDERED_COMPONENT(){
      return this.$store.getters.getRenderedComponent;
    }
  },  

  created() {
    this.setAppLayout();
    this.getFormData();
    // this.getActiveUser();
  },
  

  methods: {
    ...mapMutations({
      setCustomizerDrawer: "SET_CUSTOMIZER_DRAWER",
    }),
    emitEvent(val){
      if(val === 'user-accounts-component'){
        EventBus.$emit('addUserAccount');
      }
      else{
        console.log('');
      }
    },
    setAppLayout(){
      if(this._USER && this._USER.user_roles.includes('CHED RO ADMIN') || this._USER.user_roles.includes('SUC ADMIN') || this._USER.user_roles.includes('SUPER ADMIN')){
        this.setHorizontalLayout = false;
      }
      else{
        this.setHorizontalLayout = true;
      }
    },
    getFormData(){
      this.$store.dispatch('getFormData')
    },
    signOut(){
      this.$store.dispatch('signOut')
      .then((response) => {
        this.$router.replace(
          {
            path : '/',
            key: Math.random().toString()
          });
      })
      .catch(error => {
        this.$router.replace(
          {
            path : '/',
            key: Math.random().toString()
          });
      })
    },
    getActiveUser(){
      this.$store.dispatch('getUserProfile')
          .then((response) => {
            this.$store.commit('SET_USER_PROFILE', response.data)
            if(response && response.profile && (!response.profile.institution_id || !response.profile.region_id || response.roles.length == 0)){
              this.$router.push(
                {
                  path: '/complete/sign_up',
                  key: Math.random().toString()
                })
                .catch(() => {});
                setTimeout(() => {
                  location.reload();
                }, 500);
            }

            else{
              if(response && response.account_status && response.account_status.status.toLowerCase() == 'pending'){
                this.$router.push(
                  {
                    path: "/account/pending",
                    key: Math.random().toString()
                  })
              .catch(() => {});
                setTimeout(() => {
                  location.reload();
                }, 500);
              }
              else if(response && response.account_status && response.account_status.status.toLowerCase() == 'active'){
                if(response.user_roles.length && response.user_roles.includes('CHED RO ADMIN') || response.user_roles.includes('SUC ADMIN') || response.user_roles.includes('SUPER ADMIN')){
                  this.$router.push(
                    {
                      path: '/admin/user/accounts',
                      key: Math.random().toString()
                    })
                    .catch(() => {});
                    setTimeout(() => {
                      location.reload();
                    }, 500);
                }
                if(response.user_roles.length && response.user_roles.includes('SUC DATA PROVIDER') && response.account_status.status.toLowerCase() == 'active'){
                  this.$router.push(
                    {
                      path: '/client/survey/form/1',
                      key: Math.random().toString()
                    })
                    .catch(() => {});
                    setTimeout(() => {
                      location.reload();
                    }, 500);
                }
              }
              else if(response && response.account_status && response.account_status.status.toLowerCase() == 'disapproved'){
                this.$router.push(
                  {
                    path: "/account/disapproved",
                    key: Math.random().toString()
                  })
                  .catch(() => {});
                  setTimeout(() => {
                    location.reload();
                  }, 500);
              }
              else if(response && response.account_status && response.account_status.status.toLowerCase() == 'deactivated'){
                this.$router.push(
                  {
                    path: "/account/deactivated",
                    key: Math.random().toString()
                  })
                  .catch(() => {});
                  setTimeout(() => {
                    location.reload();
                  }, 500);
              }
            }
          })
          .catch((error) => {
            this.signOut();
          });
    },
  },
};
</script>

<style>
html{
  background-color: #EEF5F9 !important;
}
</style>