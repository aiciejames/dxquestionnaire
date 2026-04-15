<template>
  <v-container id="login" class="fill-height justify-center" tag="section">
    <v-row justify="center">
      <v-col lg="11" sm="8" xl="7">
        <v-card class="elevation-4">
          <v-row>
            <v-col lg="5 d-flex align-center" class="left-side-layout" style="min-height:600px !important;">
              <v-card class="text-center">
                <img
                  width="80px" height="80px" src="@/assets/images/icon/ched.png" />
                <v-img
                  src="@/assets/images/maintenance/maintenance_2.png"
                  height="auto"
                  cover
                ></v-img>
                <v-card-text>
                  <v-alert
                    text
                    prominent
                    type="info"
                    icon="mdi-information-outline"
                    elevation="4"
                  >
                    <h2>Under Maintenance!</h2>
                    <p>Sorry for the inconvenience but we're performing some maintenance at the moment.</p>
                  </v-alert>
                </v-card-text>
              </v-card>
            </v-col>
            <v-col lg="7" class="info d-none d-md-flex align-center justify-center side-layout" style="min-height:600px !important;">
              <div class="d-none d-sm-block">
                <div class="d-flex align-center pa-10">
                  <div>
                    <h2
                      class="display-1 white--text font-weight-bold title-text"
                    >BASELINE DATA ON DIGITAL TRANSFORMATION OF HIGHER EDUCATION INSTITUTIONS: MINDANAO SUCs</h2>
                  </div>
                </div>
              </div>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: "LandingPage",

  data() {
    return {

    }
  },

  computed: {
  },

  created() {
   
  },

  methods: {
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