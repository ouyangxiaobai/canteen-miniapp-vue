const base = {
    get() {
                return {
            url : "http://localhost:8080/ssm3k939/",
            name: "ssm3k939",
            // 退出到首页链接
            indexUrl: 'http://localhost:8080/ssm3k939/front/index.html'
        };
            },
    getProjectName(){
        return {
            projectName: "食堂订餐小程序"
        } 
    }
}
export default base
