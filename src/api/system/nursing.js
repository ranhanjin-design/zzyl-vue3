import request from '@/utils/request'

// 查询护理计划列表
export function listNursing(query) {
  return request({
    url: '/system/nursing/list',
    method: 'get',
    params: query
  })
}

// 查询护理计划详细
export function getNursing(id) {
  return request({
    url: '/system/nursing/' + id,
    method: 'get'
  })
}

// 新增护理计划
export function addNursing(data) {
  return request({
    url: '/system/nursing',
    method: 'post',
    data: data
  })
}

// 修改护理计划
export function updateNursing(data) {
  return request({
    url: '/system/nursing',
    method: 'put',
    data: data
  })
}

// 删除护理计划
export function delNursing(id) {
  return request({
    url: '/system/nursing/' + id,
    method: 'delete'
  })
}
