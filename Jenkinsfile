// Jenkinsfile — job "ef2-mobile"
// Pipeline script from SCM → https://github.com/catorceno/QA2.git
// Branch: */EF2-automatizacion-mobile    Script Path: Jenkinsfile
//
// Ejecuta la suite de Appium en BrowserStack App Automate y publica el reporte Allure.
// Jenkins corre sobre Windows: los comandos van con `bat`, no con `sh`.

pipeline {
    agent any

    tools {
        // Debe coincidir EXACTO con el nombre en Administrar Jenkins → Herramientas → NodeJS
        nodejs 'NodeJS'
    }

    options {
        timestamps()
        timeout(time: 30, unit: 'MINUTES')
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    environment {
        // App ya subida a BrowserStack (App Management)
        BROWSERSTACK_APP_ID = 'bs://d7d5c95fddbafb832aac8a46198c35c5e0b780a8'
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Dependencias') {
            steps {
                bat 'node -v'
                bat 'npm -v'
                bat 'npm install'
            }
        }

        stage('Pruebas en BrowserStack') {
            steps {
                // El wrapper inyecta BROWSERSTACK_USERNAME y BROWSERSTACK_ACCESS_KEY
                // desde la credencial guardada en Jenkins.
                browserstack(credentialsId: '197dbe0a-b305-4746-94b5-4c5817febc80') {
                    bat 'npx rimraf allure-results'
                    bat 'npx wdio run wdio.bstack.conf.js'
                }
            }
        }
    }

    post {
        always {
            allure([
                includeProperties: false,
                jdk: '',
                results: [[path: 'allure-results']]
            ])
            archiveArtifacts artifacts: 'allure-results/**', allowEmptyArchive: true
        }
        failure {
            echo 'La suite falló. Revisá el video de la sesión en BrowserStack App Automate.'
        }
    }
}
