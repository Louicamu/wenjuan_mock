const Mock=require('mockjs')
const getQuestionList=require('./data/getQuestionLIst')
const Random=Mock.Random
const getComponentList=require('./data/getComponentList')
module.exports=[{
    url:'/api/question/:id',//获取单个问卷
    method:'get',
    response(){
        return{
            errno:0,
            data:{
                id:Random.id(),
                title:Random.ctitle(),
                desc:'问卷描述',
                js:'',
                css:'',
                isDeleted:false,
                isPublished:true,
                componentList:getComponentList()
            }
        }
    }
},{
    url:'/api/question',
    method:'post',
    response(){
        return{
            errno:0,
            data:Random.id()
        }
    }
},{//获取问卷列表
    url:'/api/question',
    method:'get',
    response(ctx){
        const {url='',query={}}=ctx
        const isDeleted=url.indexOf('isDeleted=true')>=0
        const isStar=url.indexOf('isStar=true')>=0
        const pageSize=parseInt(query.pageSize)||10
        return{
            errno:0,
            data:{
                list:getQuestionList({len:pageSize,isDeleted,isStar}),//当前页
                total:100//总数，分页
            }
        }
    }
},{
    url:'/api/question/:id',
    method:'patch',
    response(){
        return{
            errno:0

        }
    }
},{
    url:'/api/question/duplicate/:id',
    method:'post',
    response(){
        return{
            errno:0,
            data:{
                id:Random.id()
            }
        }
    }
},{
    url:'/api/question',
    method:'delete',
    response(){
        return{
            errno:0
        }
    }
}]