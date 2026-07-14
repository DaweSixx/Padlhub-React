;(function (w, d, s, o, f, js, fjs) {
  w[o] =
    w[o] ||
    function () {
      ;(w[o].q = w[o].q || []).push(arguments)
    }
  w[o].q = w[o].q || []

  let isWidgetReady = false
  let loader

  function addLoaderStyles() {
    if (d.getElementById('vc-widget-loader-styles')) return

    const style = d.createElement('style')
    style.id = 'vc-widget-loader-styles'
    style.innerHTML = `
      :root {
        --accent-color: #7744FF;
      }
      
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
      
      .vc-widget-loader {
        display: inline-block;
        width: 40px;
        height: 40px;
        animation: spin 1.4s linear infinite;
        position: relative;
      }

      .vc-widget-loader::before {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: 50px;
        padding: 4px;
        background: linear-gradient(45deg, var(--accent-color, #7744FF), #ffffff);
        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        mask-composite: exclude;
      }

      .vc-widget-loader-container {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: transparent;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 999999999;
      }
    `
    d.head.appendChild(style)
  }

  function showLoader() {
    if (loader) return

    loader = d.createElement('div')
    loader.className = 'vc-widget-loader-container'
    loader.innerHTML = '<div class="vc-widget-loader"></div>'

    if (d.body) {
      d.body.appendChild(loader)
    } else {
      d.addEventListener(
        'DOMContentLoaded',
        function () {
          d.body.appendChild(loader)
        },
        { once: true }
      )
    }
  }

  function hideLoader() {
    if (loader) loader.remove()
  }

  d.addEventListener(
    'click',
    function (e) {
      const target = e.target
      const link = target && target.closest ? target.closest('a[href^="#4lGIgL"]') : null
      if (link && !isWidgetReady) showLoader()
    },
    true
  )

  addLoaderStyles()

  w[o]('init', {
  "year": 2025,
  "month": 1,
  "theme": "light",
  "title": "Расписание",
  "blocks": [],
  "channel": "cascade",
  "filters": [
    "STUDIO",
    "TRAINERS",
    "TIME",
    "DIRECTIONS"
  ],
  "currency": "RUB",
  "darkLogo": "",
  "language": "ru",
  "lightLogo": "",
  "tenantKey": "iSkq6G",
  "ymEventId": "",
  "vocabulary": {
    "room": "корт",
    "class": "занятие",
    "place": "Станция",
    "action": "записаться",
    "master": "исполнитель",
    "service": "тренировка"
  },
  "bookingDays": 14,
  "defaultView": "day",
  "description": "",
  "borderRadius": true,
  "refundMethod": "CURRENCY",
  "userContacts": {
    "requestLastName": true,
    "lastNameRequired": true,
    "requestFirstName": true,
    "firstNameRequired": true
  },
  "widgetStyles": {
    "fontColor": "#EE8B60",
    "fontFamily": "Onest",
    "accentColor": "#7744FF",
    "secondColor": "#7744FF",
    "tertiaryColor": "#1F1E20",
    "backgroundColor": "#ffffff",
    "secondAccentColor": "#F8873D"
  },
  "exercisesType": {
    "id": 6,
    "text": "Бесплатно"
  },
  "hideselectors": false,
  "isMonthlyMode": false,
  "availableTypes": [
    847,
    963,
    605,
    1208
  ],
  "showTimePicker": false,
  "masterServiceId": "null",
  "multipleBooking": true,
  "publicOfferLink": "https://padlhub.ru/docs",
  "roomNamesHidden": true,
  "availableStudios": [
    "6b2d7e60-caff-4b22-89f6-6f19d7d311ab",
    "42c6d4df-833d-480a-bdc8-986716569884",
    "588b6151-f4f5-47d9-9449-80edf8cbc748",
    "0d5504f6-ea6f-44bb-a9e4-947faf0273ab",
    "6a7a9edc-6869-40ad-a5a1-8a1cdfb746a1",
    "3656cbaa-6426-490f-a44f-915404cbdd2b"
  ],
  "roomPrefixHidden": true,
  "staticWidgetMode": true,
  "timeBeforeBooking": [
    {
      "id": "1",
      "time": 0,
      "timeWithoutTrainer": 0
    }
  ],
  "hideAvailableSpots": false,
  "phoneInputSettings": {
    "code": "+7",
    "country": "ru"
  },
  "showClassesDuration": true,
  "importantExerciseText": [
    "Приезжайте чуть раньше, чтобы успеть переодеться и к указанному времени уже быть на корте."
  ],
  "isExerciseTimeVisible": true,
  "successfulBookingText": "Мы списали одно занятие и отправили на почту все подробности. Не забудь, что приехать нужно за 15 минут до начала. Это важно!",
  "firstDirectionIsActive": false,
  "showExerciseDirections": true,
  "personalDataProcessingPolicyLink": "https://padlhub.ru/politica"
})

  js = d.createElement(s)
  fjs = document.currentScript || d.getElementsByTagName(s)[0]
  js.id = o
  js.src = f

  js.async = false

  js.onload = function () {
    isWidgetReady = true
    hideLoader()
  }

  js.onerror = function () {
    hideLoader()
  }

  fjs.parentNode.insertBefore(js, fjs)
})(window, document, 'script', '4lGIgL', 'https://cabinet.vivacrm.ru/vc-widget-group-classes.js')
