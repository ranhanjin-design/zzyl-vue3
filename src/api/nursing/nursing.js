import request from '@/utils/request'

// 查询护理等级列表
export function listNursing(query) {
  return request({
    url: '/nursing/nursing/list',
    method: 'get',
    params: query
  })
}

// 查询护理等级详细
export function getNursing(id) {
  return request({
    url: '/nursing/nursing/' + id,
    method: 'get'
  })
}

// 新增护理等级
export function addNursing(data) {
  return request({
    url: '/nursing/nursing',
    method: 'post',
    data: data
  })
}

// 修改护理等级
export function updateNursing(data) {
  return request({
    url: '/nursing/nursing',
    method: 'put',
    data: data
  })
}

// 删除护理等级
export function delNursing(id) {
  return request({
    url: '/nursing/nursing/' + id,
    method: 'delete'
  })
}
