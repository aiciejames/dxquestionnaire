<template>
  <v-container id="login" class="fill-height justify-center" tag="section">
    <v-row justify="center">
      <template v-if="false">
        <v-col cols="12">
          <v-alert
            text
            prominent
            type="info"
            icon="mdi-information-outline"
            elevation="4"
          >
            <h2>Under Maintenance!</h2>
            <p>Sorry for the inconvenience but we're performing some maintenance at the moment</p>
          </v-alert>
        </v-col>
      </template>
      <v-col lg="11" sm="8" xl="7">
        <v-card class="elevation-4">
          <v-row>
            <v-col lg="5 d-flex align-center" class="pr-0" style="min-height:600px !important;">
              <div class="px-7 pb-7 pa-sm-12" style="width: 100% !important; padding-top:0 !important;">
                <div class="text-center pb-3">
                  <v-hover
                    v-slot="{ hover }"
                  >
                  <v-avatar
                    height="80"
                    width="80"
                    :elevation="hover ? 16: 2"
                    :class="{ 'on-hover' : hover }"
                  > 
                    <img
                      width="80px" height="80px" src="@/assets/images/icon/ched.png" />
                  </v-avatar>
                  </v-hover>
                </div>
                <!-- <h2 class="font-weight-bold mt-4 blue-grey--text text--darken-2">Sign Up</h2>
                <h6 class="subtitle-1">
                  Don't have an account?
                  <a href="#/pages/boxedlogin/" class>Sign in</a>
                </h6> -->

                <h6 class="subtitle-2 text-center black--text text--lighten-4 d-sm-none">
                  BASELINE DATA TOWARDS DIGITAL TRANSFORMATION OF HIGHER EDUCATION INSTITUTIONS: <br> MINDANAO SUCs
                </h6>

                <div class="text-center mt-6">

                  <template v-if="!GET_DISCLAIMER_RESPONSE">
                    <v-chip pill medium @click="showDisclaimerDialog()">
                      <v-avatar left>
                        <v-btn color="red lighten-2" class="white--text">
                          <v-icon>mdi-google</v-icon>
                        </v-btn>
                      </v-avatar> <span class="link">Sign In With Google</span>
                    </v-chip>
                  </template>
                  
                  <template v-else>
                    <a :href="`${APP_BASE_URL}/auth/google`">
                    <v-chip pill medium>
                      <v-avatar left>
                        <v-btn color="red lighten-2" class="white--text">
                          <v-icon>mdi-google</v-icon>
                        </v-btn>
                      </v-avatar> <span class="link">Sign In With Google</span>
                    </v-chip>
                    </a>
                  </template>

                </div>
                <div class="py-5">
                  <v-divider></v-divider>
                  <h6 class="subtitle-1 py-4">
                    Sign in to continue or edit your previously saved response.
                  </h6>
                </div>
                <v-spacer></v-spacer>
                <v-row>
                  <v-col cols="12" class="text-center d-md-none d-lg-none">
                    <template v-if="!GET_DISCLAIMER_RESPONSE">
                      <v-btn class="mt-4 text-capitalize lighten-1" x-large color="primary" @click="showDisclaimerDialog()">Start Survey <v-icon right>mdi-pencil</v-icon></v-btn>
                    </template>
                    <template v-else>
                      <a :href="`${APP_BASE_URL}/auth/google`">
                        <v-btn class="mt-4 text-capitalize lighten-1" x-large color="primary" >Start Survey <v-icon right>mdi-pencil</v-icon></v-btn>
                      </a>
                    </template>
                  </v-col>
                </v-row>
              </div>
            </v-col>
            <v-col lg="7" class="info d-none d-md-flex align-center justify-center side-layout" style="min-height:600px !important;">
              <div class="d-none d-sm-block">
                <div class="d-flex align-center pa-10">
                  <div>
                    <h2
                      class="display-1 white--text font-weight-bold title-text"
                    >BASELINE DATA ON DIGITAL TRANSFORMATION OF HIGHER EDUCATION INSTITUTIONS: MINDANAO SUCs</h2>
                    <template v-if="!GET_DISCLAIMER_RESPONSE">
                        <v-btn class="mt-4 text-capitalize lighten-1" x-large color="primary" @click="showDisclaimerDialog()">Start Survey <v-icon right>mdi-pencil</v-icon></v-btn>
                    </template>
                    
                    <template v-else>
                      <a :href="`${APP_BASE_URL}/auth/google`">
                        <v-btn class="mt-4 text-capitalize lighten-1" x-large color="primary">Start Survey <v-icon right>mdi-pencil</v-icon></v-btn>
                      </a>
                    </template>
                  </div>
                </div>
              </div>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>

    <v-overlay :value="overlay"></v-overlay>

    <v-dialog
      v-model="dialog_loader"
      hide-overlay
      persistent
      width="350"
    >
      <v-card
        color="primary"
        dark
      >
        <v-card-text class="pa-5">
          <p>
            Signing In...
          </p>
          <v-progress-linear
            color="white"
            buffer-value="0"
            stream
            class="mb-0"
          ></v-progress-linear>
        </v-card-text>
      </v-card>
    </v-dialog>

    <v-dialog
      v-model="disclaimer_dialog"
      hide-overlay
      persistent
      width="900px"
      scrollable
      style="max-height: 100vh-200px;"
    >
      <v-card
      >
      <v-toolbar color="primary" dark class="text-center justify-center">
        <v-card-title class="text-center d-flex justify-center align-center flex-grow-1">
          <span class="text-h6">
            <v-icon class="mt-n1">mdi-information</v-icon>
            Disclaimer
          </span>
        </v-card-title>
        <v-btn text @click="hideDisclaimer()"><v-icon>mdi-close</v-icon></v-btn>
      </v-toolbar>
        <v-divider></v-divider>
        <v-card-text class="pa-8">
          <p class="subtitle-1">
            By accepting to participate on this survey, you agree to the following clauses:
          </p>

          <v-list-item>
            <v-list-item-icon>
              <v-icon>mdi-circle-small</v-icon>
            </v-list-item-icon>
            <v-list-item-content class="text-justify">
              You consent that your personal data will be used for the purpose of this research project.
              We want you to know that we will make all data anonymous when analyzing it – this
              means that you will not be identified.
            </v-list-item-content>
          </v-list-item>
          <v-list-item>
            <v-list-item-icon>
              <v-icon>mdi-circle-small</v-icon>
            </v-list-item-icon>
            <v-list-item-content>
              The data will be used as a group for statistical purposes and will not be point to a single
              person.
            </v-list-item-content>
          </v-list-item>
          <v-list-item>
            <v-list-item-icon>
              <v-icon>mdi-circle-small</v-icon>
            </v-list-item-icon>
            <v-list-item-content class="text-justify">
              We will not share this information with anyone outside CHEDROXI research team and
              will only be used for the establishment of baseline data on digital transformation of state universities and colleges in Mindanao.
            </v-list-item-content>
          </v-list-item>
          <v-list-item>
            <v-list-item-icon>
              <v-icon>mdi-circle-small</v-icon>
            </v-list-item-icon>
            <v-list-item-content class="text-justify">
              <span class="nowrap">
                The data will be collected through a procedure that complies with the <i class="font-weight-bold">Republic Act No. 10173 – Data Privacy Act of 2012</i>. You can read more about the data privacy act here: <br>
              </span>
              <a class="font-weight-bold" href="https://www.privacy.gov.ph/data-privacy-act/" target="_blank"> https://www.privacy.gov.ph/data-privacy-act</a>
            </v-list-item-content>
          </v-list-item>
          <v-list-item>
            <v-list-item-icon>
              <v-icon>mdi-circle-small</v-icon>
            </v-list-item-icon>
            <v-list-item-content class="text-justify">
              No one outside or not affiliated with CHEDROXI research team will have access to the
              data.
            </v-list-item-content>
          </v-list-item>
          <v-spacer vertical></v-spacer>
          <br>
          <p class="subtitle-1">
            Thank you for contributing and being a part of this project!
          </p>
          <v-checkbox v-model="status" label="I Agree" value="I Agree" hide-details></v-checkbox>
          <v-checkbox v-model="status" label="I Disagree" value="I Disagree" hide-details></v-checkbox>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions class="pa-5 justify-center">
          <template v-if="(status == null || status == 'I Agree') && status != 'I Disagree'">
            <a>
              <v-btn :disabled="status == null" color="primary" @click="hideDisclaimer()">Continue</v-btn>
            </a>
          </template>
          <template v-if="status == 'I Disagree'">
            <v-btn @click="disclaimer_dialog = false;" color="red lighten-2">Exit</v-btn>
          </template>
        </v-card-actions>
      </v-card>
    </v-dialog>

  </v-container>
</template>

<script>
export default {
  name: "LandingPage",

  data() {
    return {
      overlay: false,
      dialog_loader: false,
      disclaimer_dialog: false,
      status: null,
    };
  },

  computed: {
    APP_BASE_URL(){
      return this.$store.getters.APP_BASE_URL;
    },

    USER(){
      return this.$store.getters.GET_USER;
    },

    GET_DISCLAIMER_RESPONSE(){
      return this.$store.getters.GET_DISCLAIMER_RESPONSE;
    }
  },


  created() {
    this.checkForToken();
  },
  


  methods: {
    redirectDirectly(){
      this.$router.push(
        {
          path: '/client/survey/form/1',
          key: Math.random().toString()
        })
        .catch(() => {});
        setTimeout(() => {
          location.reload();
        }, 500);
    },

    showDisclaimerDialog(){
      this.status = null;
      this.disclaimer_dialog = true;
    },

    hideDisclaimer(){
      this.status = null;
      this.disclaimer_dialog = false;
      this.redirectDirectly();
    },

    setLoadingScreenState(state){
      this.overlay = state;
      this.dialog_loader = state;
    },

    checkForToken(){
      let full_token = {
        access_token: '',
      }

      let token = this.$route.params.token;
      if(token){
        full_token.access_token = token;
        if(full_token.access_token.length > 30){
          this.signInDirectly(full_token);
        }
      }
    },


    signInDirectly(full_token){
      this.setLoadingScreenState(true);

      setTimeout(() => {
        this.setLoadingScreenState(false);
        this.$store.commit('SET_TOKEN', full_token);

        this.getUserProfile().then((res) => {
          this.$store.commit('IS_AUTHENTICATED', true);
          this.$store.commit('SET_DISCLAIMER_RESPONSE', true);
          
          if(res && res.profile && (!res.profile.institution_id || !res.profile.region_id || res.roles.length == 0)){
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
            if(res && res.account_status && res.account_status.status.toLowerCase() == 'pending'){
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
            else if(res && res.account_status && res.account_status.status.toLowerCase() == 'active'){
              if(res.user_roles.length && res.user_roles.includes('CHED RO ADMIN') || res.user_roles.includes('SUC ADMIN') || res.user_roles.includes('SUPER ADMIN')){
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
              if(res.user_roles.length && res.user_roles.includes('SUC DATA PROVIDER') && res.account_status.status.toLowerCase() == 'active'){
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
            else if(res && res.account_status && res.account_status.status.toLowerCase() == 'disapproved'){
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
            else if(res && res.account_status && res.account_status.status.toLowerCase() == 'deactivated'){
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
        });
      }, 500);
    },

    dispatchGetUserProfile(){
      return new Promise((resolve, reject) => {
          this.$store.dispatch('getUserProfile')
          .then((response) => {
            this.$store.commit('SET_USER_PROFILE', response.data)
            resolve(response.data);
          })
          .catch((error) => {
            console.log(error)
            reject(error);
          });
      })
    },

    async getUserProfile(){
      return await this.dispatchGetUserProfile();
    }
  },
  
};
</script>

<style lang="scss" scoped>
  .side-layout{
    background: linear-gradient(to bottom, rgb(0 0 50 / 50%) 1%, rgb(0 0 0 / 28%) 500%), url(~@/assets/images/background/digital_transformation_bg2.jpg) no-repeat center center;
    background-size: cover;
    opacity: 1 !important;
  }

  .title-text{
    text-shadow: -1px 1px 0 #000,
                  1px 1px 0 #000,
                  1px -1px 0 #000,
                -1px -1px 0 #000;
  }
</style>