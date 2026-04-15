<template>
  <v-navigation-drawer
    v-model="Sidebar_drawer"
    :dark="SidebarColor !== 'white'"
    :color="SidebarColor"
    mobile-breakpoint="960"
    clipped
    :right="$vuetify.rtl"
    mini-variant-width="70"
    :expand-on-hover="expandOnHover"
    app
    id="main-sidebar"
    v-bar
  >
    <!---USer Area -->
    <v-list-item two-line class="profile-bg">
      <v-list-item-avatar>
        <img :src="_USER && _USER.photo ? _USER.photo.avatar_url : '#'" />
      </v-list-item-avatar>

      <v-list-item-content class="white--text">
        <v-list-item-title>{{ _USER && _USER.profile ? _USER.profile.full_name : '' }}</v-list-item-title>
        <v-list-item-subtitle class="caption white--text"
          >
          {{ _USER && _USER.profile ? _USER.profile.designation : '' }}
          <template v-if="userInstitution">
            <br>
            <hr class="my-2">
            {{ userInstitution ? userInstitution.institution_name : '' }}
          </template>
          </v-list-item-subtitle
        >
      </v-list-item-content>
    </v-list-item>
    <!---USer Area -->

    <v-list expand nav class="mt-1">
      <template v-for="(item, i) in items">
        <!---If Sidebar Caption -->
        <v-row v-if="item.header" :key="item.header" align="center">
          <v-col cols="12">
            <v-subheader v-if="item.header" class="d-block text-truncate">{{
              item.header
            }}</v-subheader>
          </v-col>
        </v-row>
        <!---If Sidebar Caption -->
        <BaseItemGroup
          v-else-if="item.children"
          :key="`group-${i}`"
          :item="item"
        ></BaseItemGroup>

        <BaseItem v-else :key="`item-${i}`" :item="item" />
      </template>
      <!---Sidebar Items -->
    </v-list>
  </v-navigation-drawer>
</template>

<script>
import { mapState } from "vuex";
import VerticalSidebarItems from "./VerticalSidebarItems";
export default {
  name: "Vertical-Sidebar",
  props: {
    expandOnHover: {
      type: Boolean,
      default: false,
    },
  },
  data: () => ({
    items: VerticalSidebarItems,
  }),
  computed: {
    ...mapState(["SidebarColor", "SidebarBg"]),
    Sidebar_drawer: {
      get() {
        return this.$store.state.Sidebar_drawer;
      },
      set(val) {
        this.$store.commit("SET_SIDEBAR_DRAWER", val);
      },
    },
    _USER(){
      return this.$store.getters.GET_USER;
    },

    GET_FORM_DATA() {
      return this.$store.getters.GET_FORM_DATA;
    },

    institutions(){
      return this.GET_FORM_DATA && this.GET_FORM_DATA.institutions ? this.GET_FORM_DATA.institutions : [];
    },

    userInstitution(){
      return this.institutions.find((val) => val.id == this._USER.institution_id);
    }
  },
  watch: {
    "$vuetify.breakpoint.smAndDown"(val) {
      this.$emit("update:expandOnHover", !val);
    },
  },

  methods: {},
};
</script>
<style lang="scss">
#main-sidebar {
  box-shadow: 1px 0 20px rgba(0, 0, 0, 0.08);
  -webkit-box-shadow: 1px 0 20px rgba(0, 0, 0, 0.08);
  .v-navigation-drawer__border {
    display: none;
  }
  .v-list {
    padding: 8px 15px;
  }
  .v-list-item {
    &__icon--text,
    &__icon:first-child {
      justify-content: center;
      text-align: center;
      width: 20px;
    }
  }
  .profile-bg {
    background-size: cover !important;
    background: url(~@/assets/images/background/profile-bg-official.jpg) no-repeat center center;
    .v-avatar {
      padding: 45px 0;
    }
  }
}
</style>