<template>
  <div class="error-box blue-grey lighten-5">
    <div class="py-12">
      <div class="text-center">
        <h3 class="error-title error--text">Account is Deactivated</h3>
        <h3 class="text-uppercase error-subtitle">Your account has been deactivated!</h3>
        <p class="text-muted mt-4 mb-4">WE ARE REALLY SORRY, YOU HAVE NO LONGER ACCESS TO THIS SITE</p>
        <v-btn :disabled="isLoading" :loading="isLoading" class="ml-2" color="info" @click="signOut()">Return to Home</v-btn>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Error",
  data: () => ({
    isLoading: false
  }),
  
  computed: {
    USER(){
      return this.$store.getters.GET_USER;
    },
  },


  watch: {
    USER(){
      if(this.USER && this.USER.status == 1){
      if(this.USER.user_roles.includes('SUC DATA PROVIDER')){
        this.$router.push({path: '/client/survey/form/1',});
      }
      else{
        this.$router.push({ path: "/admin/user/accounts" });
      }
    }
    }
  },

  mounted(){
    this.getActiveUser();
    if(this.USER && this.USER.status == 1){
      if(this.USER.user_roles.includes('SUC DATA PROVIDER')){
        this.$router.push({path: '/client/survey/form/1',});
      }
      else{
        this.$router.push({ path: "/admin/user/accounts" });
      }
    }
  },


  methods: {
    signOut(){
      this.isLoading = true;
      this.$store.dispatch('signOut')
      .then((response) => {
        this.isLoading = false;
        this.$router.push({path : '/'});
      })
      .catch(error => {
        this.isLoading = false;
        this.$router.push({path : '/'});
      })
    },

    getActiveUser(){
      this.$store.dispatch('getUserProfile')
          .then((response) => {
            this.$store.commit('SET_USER_PROFILE', response.data)
          })
          .catch((error) => {
          });
    },
  }
};
</script>

<style lang="scss">
.error-box {
    height: 100%;
    width: 100%;
    position: fixed;
    background-position: top center;
    background-repeat: no-repeat;
    background: url("../../assets/images/background/error-bg.jpg");
}
.error-title{
    font-size: 90px;
    font-weight: 900;
    text-shadow: 4px 4px 0 #fff, 6px 6px 0 #343a40;
    line-height: 210px;
}

@media (max-width: 991px) {
    .error-title {
        font-size: 120px;
        line-height: 120px;
    }
}

@media (max-width: 767px) {
    .error-title {
        font-size: 40px;
        line-height: 40px;
    }
}
</style>