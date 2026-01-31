import request from '../request'

export const articlefenlei = () => {
    return request.get('/my/cate/list')
}

export const addfenlei = data => {
    return request.post('/my/cate/add', data)
}

export const delllist = data => {
    return request.delete('/my/cate/del', {
        params: {
            id: data
        }
    })
}
export const edit = data => {
    return request.get('/my/cate/info', {
        params: {
            id: data
        }
    })
}

export const editcategory = data => {
    return request.put('/my/cate/info', data)
}

export const artclelisting = data => {
    return request.get('/my/article/list', {
        params: data
    })
}

export const postarticle = data => {
    return request.post('/my/article/add', data)
}

export const delarticle = data => {
    return request.delete('/my/article/info', {
        params: {
            id: data
        }
    })
}

export const editlist = data => {
    return request.get('/my/article/info', {
        params: {
            id: data
        }
    })
}

export const updatearticle = data => {
    return request.put('/my/article/info', data)
}
