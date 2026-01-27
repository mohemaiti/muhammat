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
