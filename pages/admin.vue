<template>
  <div class="admin-page">
    <!-- Login -->
    <div v-if="!authenticated" class="admin-login">
      <div class="login-card">
        <img src="/logo.jpg" alt="GSK1" class="login-logo" />
        <h1 class="login-title">{{ $t('admin.title') }}</h1>
        <div class="form-group">
          <label class="form-label">{{ $t('admin.password') }}</label>
          <input v-model="password" type="password" class="form-input" @keyup.enter="login" />
        </div>
        <button @click="login" class="btn btn-primary btn-full" :disabled="!password">
          {{ $t('admin.login') }}
        </button>
        <p v-if="loginError" class="login-error">Неверный пароль</p>
      </div>
    </div>

    <!-- Dashboard -->
    <div v-else class="admin-dashboard">
      <div class="admin-header">
        <div class="container admin-header-inner">
          <div class="admin-header-left">
            <img src="/logo.jpg" alt="GSK1" class="admin-logo" />
            <h1 class="admin-title">{{ $t('admin.title') }}</h1>
          </div>
          <button @click="logout" class="btn btn-outline btn-sm">
            {{ $t('admin.logout') }}
          </button>
        </div>
      </div>

      <div class="container admin-content">
        <!-- Tabs -->
        <div class="admin-tabs">
          <button
            class="tab-btn"
            :class="{ active: activeTab === 'applications' }"
            @click="activeTab = 'applications'"
          >
            {{ $t('admin.applications') }}
            <span v-if="newAppsCount > 0" class="tab-badge">{{ newAppsCount }}</span>
          </button>
          <button
            class="tab-btn"
            :class="{ active: activeTab === 'portfolio' }"
            @click="activeTab = 'portfolio'"
          >
            {{ $t('admin.portfolio_mgmt') }}
          </button>
        </div>

        <!-- Applications Tab -->
        <div v-if="activeTab === 'applications'" class="tab-content">
          <div v-if="applications.length === 0" class="empty-admin">
            <p>{{ $t('admin.no_apps') }}</p>
          </div>
          <div v-else class="apps-list">
            <div
              v-for="app in applications"
              :key="app.id"
              class="app-card"
              :class="{ unread: app.status === 'new' }"
            >
              <div class="app-header">
                <div>
                  <h3 class="app-name">{{ app.name }}</h3>
                  <span class="app-date">{{ formatDate(app.date) }}</span>
                </div>
                <div class="app-actions">
                  <span class="app-status" :class="app.status">
                    {{ app.status === 'new' ? $t('admin.new') : $t('admin.read') }}
                  </span>
                  <button
                    v-if="app.status === 'new'"
                    @click="markRead(app.id)"
                    class="btn btn-sm btn-outline"
                  >
                    {{ $t('admin.mark_read') }}
                  </button>
                </div>
              </div>
              <div class="app-details">
                <p><strong>Email:</strong> {{ app.email }}</p>
                <p v-if="app.phone"><strong>{{ $t('contacts.phone') }}:</strong> {{ app.phone }}</p>
                <p class="app-message">{{ app.message }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Portfolio Tab -->
        <div v-if="activeTab === 'portfolio'" class="tab-content">
          <div class="portfolio-admin-header">
            <button @click="showAddForm = !showAddForm" class="btn btn-primary btn-sm">
              + {{ $t('admin.add_project') }}
            </button>
          </div>

          <!-- Add form -->
          <div v-if="showAddForm" class="add-form card" style="padding: 24px; margin-bottom: 24px;">
            <div class="form-group">
              <label class="form-label">{{ $t('admin.project_title') }}</label>
              <input v-model="newProject.title" type="text" class="form-input" />
            </div>
            <div class="form-group">
              <label class="form-label">{{ $t('admin.project_desc') }}</label>
              <textarea v-model="newProject.description" class="form-textarea" rows="3"></textarea>
            </div>
            <div class="form-row-admin">
              <div class="form-group">
                <label class="form-label">{{ $t('admin.project_category') }}</label>
                <select v-model="newProject.category" class="form-select">
                  <option value="residential">Residential</option>
                  <option value="commercial">Commercial</option>
                  <option value="industrial">Industrial</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">{{ $t('admin.project_year') }}</label>
                <input v-model="newProject.year" type="text" class="form-input" />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">{{ $t('admin.project_image') }}</label>
              <input v-model="newProject.image" type="url" class="form-input" placeholder="https://..." />
            </div>
            <div class="form-actions">
              <button @click="addProject" class="btn btn-primary btn-sm">{{ $t('admin.save') }}</button>
              <button @click="showAddForm = false" class="btn btn-outline btn-sm">Отмена</button>
            </div>
          </div>

          <!-- Projects list -->
          <div class="portfolio-admin-list">
            <div v-for="p in portfolioProjects" :key="p.id" class="portfolio-admin-item">
              <div class="pai-info">
                <img v-if="p.image" :src="p.image" class="pai-thumb" />
                <div>
                  <h4 class="pai-title">{{ p.title }}</h4>
                  <p class="pai-meta">{{ p.category }} · {{ p.year }}</p>
                </div>
              </div>
              <button @click="deleteProject(p.id)" class="btn btn-sm" style="color: var(--danger);">
                {{ $t('admin.delete') }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: false })

const password = ref('')
const authenticated = ref(false)
const loginError = ref(false)
const activeTab = ref('applications')
const showAddForm = ref(false)

const applications = ref([])
const portfolioProjects = ref([])

const newProject = reactive({
  title: '',
  description: '',
  category: 'residential',
  image: '',
  year: new Date().getFullYear().toString(),
})

const newAppsCount = computed(() =>
  applications.value.filter((a) => a.status === 'new').length
)

const login = async () => {
  try {
    const res = await $fetch('/api/auth', {
      method: 'POST',
      body: { password: password.value },
    })
    if (res.success) {
      authenticated.value = true
      loginError.value = false
      loadData()
    }
  } catch {
    loginError.value = true
  }
}

const logout = () => {
  authenticated.value = false
  password.value = ''
}

const loadData = async () => {
  try {
    applications.value = await $fetch('/api/applications')
  } catch { /* empty */ }
  try {
    portfolioProjects.value = await $fetch('/api/portfolio')
  } catch { /* empty */ }
}

const markRead = async (id) => {
  try {
    await $fetch(`/api/applications`, {
      method: 'PATCH',
      body: { id, status: 'read' },
    })
    const app = applications.value.find((a) => a.id === id)
    if (app) app.status = 'read'
  } catch { /* empty */ }
}

const addProject = async () => {
  try {
    const project = await $fetch('/api/portfolio', {
      method: 'POST',
      body: { ...newProject },
    })
    portfolioProjects.value.push(project)
    Object.assign(newProject, { title: '', description: '', category: 'residential', image: '', year: new Date().getFullYear().toString() })
    showAddForm.value = false
  } catch { /* empty */ }
}

const deleteProject = async (id) => {
  try {
    await $fetch(`/api/portfolio`, {
      method: 'DELETE',
      body: { id },
    })
    portfolioProjects.value = portfolioProjects.value.filter((p) => p.id !== id)
  } catch { /* empty */ }
}

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
</script>

<style scoped>
.admin-login {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg);
  padding: 20px;
}

.login-card {
  background: var(--white);
  padding: 48px;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  width: 100%;
  max-width: 400px;
}

.login-logo {
  height: 48px;
  margin-bottom: 24px;
}

.login-title {
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 24px;
}

.btn-full {
  width: 100%;
  justify-content: center;
}

.login-error {
  margin-top: 12px;
  color: var(--danger);
  font-size: 14px;
  text-align: center;
}

.admin-header {
  background: var(--white);
  border-bottom: 1px solid var(--gray-pale);
  padding: 16px 0;
  position: sticky;
  top: 0;
  z-index: 100;
}

.admin-header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.admin-header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.admin-logo {
  height: 36px;
}

.admin-title {
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 700;
}

.admin-content {
  padding: 32px var(--container-x);
}

.admin-tabs {
  display: flex;
  gap: 4px;
  margin-bottom: 32px;
  border-bottom: 2px solid var(--gray-pale);
}

.tab-btn {
  padding: 12px 24px;
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 600;
  color: var(--text-muted);
  border-bottom: 2px solid transparent;
  margin-bottom: -2px;
  transition: var(--transition);
  display: flex;
  align-items: center;
  gap: 8px;
}

.tab-btn:hover {
  color: var(--navy);
}

.tab-btn.active {
  color: var(--navy);
  border-bottom-color: var(--navy);
}

.tab-badge {
  padding: 2px 8px;
  background: var(--danger);
  color: var(--white);
  font-size: 11px;
  border-radius: 100px;
  font-weight: 700;
}

.empty-admin {
  text-align: center;
  padding: 64px 0;
  color: var(--text-muted);
}

.apps-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.app-card {
  padding: 24px;
  background: var(--white);
  border: 1px solid var(--gray-pale);
  border-radius: var(--radius);
}

.app-card.unread {
  border-left: 3px solid var(--navy);
  background: rgba(27, 58, 107, 0.02);
}

.app-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
}

.app-name {
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 700;
}

.app-date {
  font-size: 13px;
  color: var(--text-muted);
}

.app-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.app-status {
  padding: 4px 12px;
  border-radius: 100px;
  font-size: 12px;
  font-weight: 600;
}

.app-status.new {
  background: rgba(27, 58, 107, 0.1);
  color: var(--navy);
}

.app-status.read {
  background: var(--bg);
  color: var(--text-muted);
}

.app-details p {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 4px;
}

.app-message {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--gray-pale);
  line-height: 1.6;
}

.portfolio-admin-header {
  margin-bottom: 24px;
}

.form-row-admin {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-actions {
  display: flex;
  gap: 12px;
  margin-top: 8px;
}

.portfolio-admin-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.portfolio-admin-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  background: var(--white);
  border: 1px solid var(--gray-pale);
  border-radius: var(--radius);
}

.pai-info {
  display: flex;
  align-items: center;
  gap: 16px;
}

.pai-thumb {
  width: 64px;
  height: 44px;
  object-fit: cover;
  border-radius: 6px;
}

.pai-title {
  font-family: var(--font-display);
  font-size: 15px;
  font-weight: 600;
}

.pai-meta {
  font-size: 13px;
  color: var(--text-muted);
}

@media (max-width: 768px) {
  .admin-content {
    padding: 24px 20px;
  }

  .app-header {
    flex-direction: column;
    gap: 8px;
  }

  .form-row-admin {
    grid-template-columns: 1fr;
  }

  .portfolio-admin-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
}
</style>
