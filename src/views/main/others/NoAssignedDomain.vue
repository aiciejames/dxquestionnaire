<template>
  <div>
    <v-card>
      <v-card-text>
        <v-row>
          <v-col class="text-center" cols="12">
            <div class="d-flex align-center justify-center">
              <v-img
                contain
                max-height="300px"
                max-width="600px"
                :src="require('@/assets/images/background/no-domains.svg')"
              ></v-img>
            </div>
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="12" md="6" lg="6" offset-md="3" offset-lg="3" offset-xl="3">
            <v-alert
              border="bottom"
              colored-border
              prominent
              border-left
              type="warning"
              elevation="2"
            >
              <div class="text-h6">
                No Assigned Domains Found
              </div>
              <div>
                Apologies! Currently, there are no domains assigned to you.
              </div>
            </v-alert>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
  </div>
</template>

<script>
export default {
  name: 'DxsurveyChedroxiComNoAssignedDomain',

  data() {
    return {
      
    };
  },

  computed: {
    USER(){
      return this.$store.getters.GET_USER;
    },

    DOMAINS_ASSIGNED(){
      if(this.USER && this.USER.domains.length > 0){
          return this.USER.domains.map((val) => val.name);
      }

      return [];
    }
  },

  mounted(){
    this.getActiveUser();
  },

  methods: {
    verifyAssignedDomains(){
      if(this.DOMAINS_ASSIGNED && this.DOMAINS_ASSIGNED.length > 0){
        this.$router.push({path: '/client/survey/form/1',});
      }
    },

    getActiveUser(){
      this.$store.dispatch('getUserProfile')
      .then((response) => {
        this.$store.commit('SET_USER_PROFILE', response.data)
        this.verifyAssignedDomains();
        if(this.USER && this.USER.status == 2){
            this.$router.push({ path: "/account/pending"});
        }
      })
      .catch((error) => {
      });
    },
  },
};
</script>

<style lang="scss" scoped>

</style>