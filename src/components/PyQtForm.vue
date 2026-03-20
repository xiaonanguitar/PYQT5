<template>
  <el-card class="pyqt-form-card" shadow="hover">
    <template #header>
      <div class="card-header">
        <span>表单</span>
      </div>
    </template>
    
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="100px"
      label-position="left"
    >
      <el-form-item label="用户名" prop="username">
        <el-input 
          v-model="form.username" 
          placeholder="请输入用户名"
          clearable
        />
      </el-form-item>
      
      <el-form-item label="密码" prop="password">
        <el-input 
          v-model="form.password" 
          type="password"
          placeholder="请输入密码"
          show-password
          clearable
        />
      </el-form-item>
      
      <el-form-item label="选择文件" prop="file">
        <el-upload
          ref="uploadRef"
          class="file-upload"
          action="#"
          :auto-upload="false"
          :on-change="handleFileChange"
          :on-remove="handleFileRemove"
          :limit="1"
        >
          <el-button type="default" :icon="FolderOpened">
            选择文件
          </el-button>
          <template #tip>
            <div class="upload-tip">点击选择文件</div>
          </template>
        </el-upload>
      </el-form-item>
      
      <el-form-item label="下拉选择" prop="select">
        <el-select 
          v-model="form.select" 
          placeholder="请选择"
          style="width: 100%"
        >
          <el-option label="选项一" value="option1" />
          <el-option label="选项二" value="option2" />
          <el-option label="选项三" value="option3" />
        </el-select>
      </el-form-item>
      
      <el-form-item label="备注" prop="remark">
        <el-input
          v-model="form.remark"
          type="textarea"
          :rows="3"
          placeholder="请输入备注信息"
        />
      </el-form-item>
      
      <el-form-item>
        <el-button type="primary" :icon="Check" @click="handleSubmit">
          提交
        </el-button>
        <el-button :icon="RefreshLeft" @click="handleReset">
          重置
        </el-button>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { FolderOpened, Check, RefreshLeft } from '@element-plus/icons-vue'

const formRef = ref(null)
const uploadRef = ref(null)

const form = reactive({
  username: '',
  password: '',
  file: null,
  select: '',
  remark: ''
})

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
  ],
  select: [
    { required: true, message: '请选择选项', trigger: 'change' }
  ]
}

const handleFileChange = (file) => {
  form.file = file
}

const handleFileRemove = () => {
  form.file = null
}

const handleSubmit = async () => {
  if (!formRef.value) return
  
  await formRef.value.validate((valid) => {
    if (valid) {
      ElMessage.success('表单提交成功！')
      console.log('Form data:', form)
    } else {
      ElMessage.warning('请完善表单信息')
    }
  })
}

const handleReset = () => {
  formRef.value?.resetFields()
  uploadRef.value?.clearFiles()
  form.file = null
}
</script>

<style scoped>
.pyqt-form-card {
  width: 100%;
  max-width: 600px;
}

.card-header {
  font-weight: 600;
  font-size: 14px;
}

.upload-tip {
  font-size: 12px;
  color: #999999;
  margin-top: 8px;
}
</style>
