pipeline {
    agent any

    options { timeout(time: 60, unit: 'MINUTES') }

    parameters {
        choice(
            name: 'INCISO',
            choices: ['@inciso1', '@inciso2', '@inciso3', '@inciso1 or @inciso2 or @inciso3'],
            description: 'Tags de Cucumber a ejecutar en BrowserStack'
        )
        string(
            name: 'APP_ID',
            defaultValue: 'bs://d7d5c95fddbafb832aac8a46198c35c5e0b780a8',
            description: 'Identificador del APK subido a BrowserStack App Automate'
        )
    }

    environment {
        BROWSERSTACK_USERNAME   = credentials('browserstack-username')
        BROWSERSTACK_ACCESS_KEY = credentials('browserstack-access-key')
        BROWSERSTACK_APP_ID     = "${params.APP_ID}"
    }

    stages {
        stage('Verificar entorno') {
            steps {
                bat 'node -v'
                bat 'npm -v'
            }
        }

        stage('Instalar dependencias') {
            steps { bat 'npm ci' }
        }

        stage('Limpiar resultados') {
            steps { bat 'npm run clean:allure' }
        }

        stage('Ejecutar pruebas en BrowserStack') {
            steps {
                catchError(buildResult: 'UNSTABLE', stageResult: 'FAILURE') {
                    bat "npx wdio run wdio.bs.conf.js --cucumberOpts.tags=\"${params.INCISO}\""
                }
            }
        }
    }

    post {
        always {
            allure([
                includeProperties: false,
                jdk: '',
                commandline: 'allure',
                results: [[path: 'allure-results']],
                reportBuildPolicy: 'ALWAYS'
            ])
        }
    }
}
