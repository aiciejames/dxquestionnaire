<template>
  <div>
    <div class="d-sm-flex d-md-flex align-center">
      <div>
        <v-radio
          label="Others"
          value="Others"
          hide-details
        ></v-radio>
      </div>
      <div class="mx-3"></div>
      <v-col cols="12" md="5" lg="5" class="pa-0">
        <v-text-field
          class="pt-0"
          label="please specify"
          hide-details
        >
        </v-text-field>
      </v-col>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DxsurveyChedroxiComOtherWithTextBox',

  data() {
    return {
      
    };
  },

  mounted() {
    
  },

  methods: {
    
  },
};
</script>

<style lang="scss" scoped>

</style>