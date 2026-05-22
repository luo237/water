// pages/index/index.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    array: [{
        message: 'foo',
      }, {
        message: 'bar'
      }],
      rate:"0",
      rate_l:0,
      rate_ml:0,
      status:" ",
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.request()
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  },

  //发送请求
  request:function(){
      var timer=setInterval(()=>{
        var that=this
          try{
            console.log("request start!")
            wx.request({
              method:'GET',
              //url: 'http://127.0.0.1:8000',
              url: 'http://175.178.100.193:8000',
             //url: 'http://192.168.146.1',
              data: {
                x: 'hi',
              },
              header: {
                'content-type': 'application/json' // 默认值
              },
              success(res){
                console.log("res:"+res.data);
                that.setData({
                  rate_ml:Number(res.data)*8.1.toFixed(2),
                  status:'ok',
                })
            },
            
            fail(e){  
                console.log('fail'+e.data)
            },
            complete(){   
                 console.log('complete')   
            }
            })
          }catch(e){
              console.log("err:"+e)
          }
      },4000)
  }

    
})