<template>
  <v-app-bar
    class="horizontal-header"
    app
    clipped-left
    clipped-right
    :color="navbarColor"
    :dark="navbarColor !== 'white'"
  >
    <v-container class="py-0 d-flex">
      <!-- ---------------------------------- -->
      <!--- light Logo part -->
      <!-- ---------------------------------- -->
      <v-toolbar-title
        class="align-center d-flex mt-n1"
        :class="`${showLogo ? 'logo-width' : ''}`"
        v-if="navbarColor !== 'white'"
      >
        <span class="logo-icon">
          <img src="@/assets/images/icon/ched-40x40.png" height="40px" width="40px" class="mt-2" />
        </span>
        <span class="logo-text ml-2" :class="`${showLogo ? '' : 'hidelogo'}`">
          DX-Survey
        </span>
      </v-toolbar-title>
      <!-- ---------------------------------- -->
      <!---  dark Logo part -->
      <!-- ---------------------------------- -->
      <v-toolbar-title
        class="align-center d-flex mt-n1"
        :class="`${showLogo ? 'logo-width' : ''}`"
        v-else
      >
        <span class="logo-icon">
          <img src="@/assets/images/icon/ched-40x40.png" height="40px" width="40px" class="mt-2" />
        </span>
        <span class="logo-text ml-2" :class="`${showLogo ? '' : 'hidelogo'}`">
          DX-Survey
        </span>
      </v-toolbar-title>
      <!-- ---------------------------------- -->
      <!--- end Logo part -->
      <!-- ---------------------------------- -->
      <!-- ---------------------------------- -->
      <!---/Toggle sidebar part -->
      <!-- ---------------------------------- -->
      <div @click="showhideLogo" class="d-block d-lg-none md-none">
        <v-app-bar-nav-icon
          @click="
            $vuetify.breakpoint.smAndDown
              ? setSidebarDrawer(!Sidebar_drawer)
              : $emit('input', !value)
          "
        />
      </div>
      <!-- ---------------------------------- -->
      <!---/Toggle sidebar part -->
      <!-- ---------------------------------- -->
      <!-- ---------------------------------- -->
      <v-spacer />
      <!-- ---------------------------------- -->
      <!---right part -->
    <!---Notifications -->
    <!-- <v-menu
      bottom
      left
      offset-y
      origin="top right"
      transition="scale-transition"
    >
      <template v-slot:activator="{ on }">
        <v-btn dark icon v-on="on" class="mr-2">
          <v-badge :color="notifications.length > 0 ? 'red' : ''" dot
            >
            <v-icon>mdi-bell</v-icon>
          </v-badge>
        </v-btn>
      </template>

      <v-list>
        <h4 class="px-5 pt-2 py-3 font-weight-medium title">Notifications</h4>
        <v-divider></v-divider>
        <template v-if="notifications.length > 0">
          <v-list-item v-for="(item, i) in notifications" :key="i" @click="href">
            <v-list-item-title>
              <div class="d-flex align-center py-3">
                <div class="mr-3">
                  <v-badge
                    bordered
                    bottom
                    :color="item.avatarstatus"
                    dot
                    offset-x="10"
                    offset-y="10"
                  >
                    <v-avatar>
                      <img
                        :src="
                          'https://www.wrappixel.com/demos/admin-templates/materialpro-bootstrap-latest/material-pro/src/assets/images/users/' +
                          item.avatar +
                          '.jpg'
                        "
                        :alt="item.title"
                      />
                    </v-avatar>
                  </v-badge>
                </div>
                <div>
                  <h4 class="font-weight-medium">{{ item.title }}</h4>
                  <span
                    class="text--secondary caption descpart d-block text-truncate"
                    >{{ item.desc }}</span
                  >
                  <small class="text--secondary">{{ item.time }}</small>
                </div>
              </div>
            </v-list-item-title>
          </v-list-item>
        </template>
        <template v-else>
          <v-list-item>
            <v-list-item-title>
              <v-list-item-content>
                No Notifications
              </v-list-item-content>
            </v-list-item-title>
          </v-list-item>
        </template>
      </v-list>
    </v-menu> -->
    <!---Notifications -->
    <!---User -->
    <v-menu
      v-model="profile_menu"
      bottom
      left
      offset-y
      origin="top right"
      transition="scale-transition"
    >
      <template v-slot:activator="{ on }">
        <v-btn dark icon v-on="on" class="mr-1">
          <v-avatar size="40">
            <!-- <img :src="_USER && _USER.photo ? _USER.photo.avatar_url : '#'" :alt="_USER && _USER.profile ? _USER.profile.full_name : 'User'" /> -->
            <img src="@/assets/images/icon/user-male.png" alt="User Photo" />
          </v-avatar>
        </v-btn>
      </template>

      <v-list>
        <v-list-item
          v-for="(item, i) in userprofile"
          :key="i"
          @click="goTo(item.to)"
        >
          <v-list-item-title><v-icon class="mt-n1">{{ item.icon }}</v-icon> {{ item.title }}</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-menu>
    <!---User -->
  
    <div class="link align-self-center mr-2 d-none d-sm-flex float-right" @click="profile_menu = true;" style="cursor: pointer;">
      {{ _USER && _USER.profile && _USER.profile.full_name}}
    </div>

    <v-dialog v-model="dialog" persistent max-width="400">
      <v-card>
        <v-card-title class="headline">
          <v-icon left>
            mdi-help-circle-outline
          </v-icon>
          Confirmation
        </v-card-title>
        <v-card-text class="pa-5">
          <h4 class="subtitle-1">
            Are you sure you want to sign out?
          </h4>
          </v-card-text>
        <v-card-actions class="px-5 pb-5">
          <v-spacer></v-spacer>
          <v-btn color="primary" text @click="dialog = false">Cancel</v-btn>
          <v-btn color="primary" @click="signOut()" :loading="isProcessing" :disabled="isProcessing">Yes</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    </v-container>
  </v-app-bar>
</template>
<script>
// Utilities
import { mapState, mapMutations } from "vuex";
export default {
  name: "HorizontalHeader",

  components: {},

  props: {
    value: {
      type: Boolean,
      default: false,
    },
  },
  data: () => ({
    showLogo: true,
    showSearch: false,
    profile_menu: false,
    notifications: [

    ],

    userprofile: [
      { title: "Logout", to: "/", icon: 'mdi-logout-variant' },
    ],
    href() {
      return undefined;
    },
    dialog: false,
    isProcessing: false,

  }),

  computed: {
    ...mapState(["navbarColor", "Sidebar_drawer"]),
    _USER(){
      return this.$store.getters.GET_USER;
    },
  },

  methods: {
    ...mapMutations({
      setSidebarDrawer: "SET_SIDEBAR_DRAWER",
    }),
    showhideLogo: function () {
      this.showLogo = !this.showLogo;
    },
    searchbox: function () {
      this.showSearch = !this.showSearch;
    },
    goTo(val){
      if(val === '/'){
        this.dialog = true;
      }
      else{
        // this.$router.push({'path' : val}).catch(()=>{});
      }
    },
    signOut(){
      this.isProcessing = true;
      this.$store.dispatch('signOut')
      .then((response) => {
        this.dialog = false;
        this.isProcessing = false;
        this.$router.replace(
          {
            path : '/',
            key: Math.random().toString()
          })
      })
      .catch(error => {
        this.isProcessing = false;
        this.$router.replace(
          {
            path : '/',
            key: Math.random().toString()
          });
      })
    },
  },
};
</script>

<style lang="scss" scoped>
.hidelogo {
  display: none;
}
.searchinput {
  position: absolute;
  width: 100%;
  margin: 0;
  left: 0;
  z-index: 10;
  padding: 0 15px;
}
.descpart {
  max-width: 220px;
}

@media (min-width: 1024px) {
  .horizontalstyle {
    .logo-width {
      position: absolute;
      left: auto !important;
      margin: 0 auto;
      width: 235px;
    }
  }
}
</style>