import { useState } from 'react'
import { Link } from 'react-router-dom'

// Mailchimp audience form. These IDs are public (they appear in any embedded form).
const ENDPOINT = 'https://digital-twilight.us15.list-manage.com/subscribe/post-json'
const LIST = { u: 'ac29f02a4b8cdadbd2ff9308c', id: '166d30ed21', f_id: '00a2c2e1f0' }
const TRAP = `b_${LIST.u}_${LIST.id}`
const BROCHURE = '/mompreneur-power-package.pdf'

// Mailchimp does not allow fetch() from other sites, so the reply comes back through a script tag.
function subscribe(fields) {
  return new Promise((resolve, reject) => {
    const callback = `mcSignup${Date.now()}`
    const script = document.createElement('script')
    const timer = setTimeout(() => finish(reject), 10000)
    function finish(done, value) {
      clearTimeout(timer)
      delete window[callback]
      script.remove()
      done(value)
    }
    window[callback] = data => finish(resolve, data)
    script.onerror = () => finish(reject)
    script.src = `${ENDPOINT}?${new URLSearchParams({ ...LIST, ...fields, c: callback })}`
    document.body.appendChild(script)
  })
}

export default function BrochureSignup() {
  const [status, setStatus] = useState('idle')

  const [reason, setReason] = useState('')
  const [checkUrl, setCheckUrl] = useState('')

  const submit = async e => {
    e.preventDefault()
    const form = new FormData(e.target)
    setStatus('sending')
    setReason('')
    try {
      const data = await subscribe({ EMAIL: form.get('EMAIL'), [TRAP]: form.get(TRAP) })
      if (data.result === 'success') return setStatus('done')
      if (/already subscribed/i.test(data.msg)) return setStatus('known')
      // Mailchimp sometimes wants a human check, which only its own page can show.
      if (/captcha/i.test(data.msg)) {
        const page = ENDPOINT.replace('post-json', 'post')
        setCheckUrl(`${page}?${new URLSearchParams({ ...LIST, EMAIL: form.get('EMAIL') })}`)
        return setStatus('captcha')
      }
      // Mailchimp's reply can start with a field number and contain HTML links.
      setReason(data.msg.replace(/<[^>]*>/g, '').replace(/^\d+ - /, ''))
      setStatus('error')
    } catch {
      setReason('Mailchimp could not be reached. An ad blocker may be stopping it.')
      setStatus('error')
    }
  }

  if (status === 'captcha') {
    return (
      <div className="mp-signup-done" role="status">
        <p>One last step: a quick security check on Mailchimp's page, which opens in a new tab.</p>
        <a
          className="mp-btn mp-btn--solid"
          href={checkUrl}
          target="_blank"
          rel="noopener"
          onClick={() => setTimeout(() => setStatus('checked'))}
        >
          Complete the check
        </a>
      </div>
    )
  }

  if (['done', 'known', 'checked'].includes(status)) {
    return (
      <div className="mp-signup-done" role="status">
        <p>
          {status === 'known'
            ? "You're already on the list. Here is your brochure."
            : 'Thank you, your brochure is ready. If a confirmation email arrives, please click the link in it.'}
        </p>
        <a className="mp-btn mp-btn--solid" href={BROCHURE} target="_blank" rel="noopener">Download the brochure</a>
        <p className="mp-note">PDF, 10 pages, 11 MB</p>
      </div>
    )
  }

  return (
    <form className="mp-signup" onSubmit={submit}>
      <label className="mp-signup-label" htmlFor="brochure-email">Your email</label>
      <div className="mp-signup-row">
        <input id="brochure-email" type="email" name="EMAIL" required autoComplete="email" placeholder="name@example.com" />
        <button type="submit" className="mp-btn mp-btn--solid" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Get the brochure'}
        </button>
      </div>
      <label className="mp-signup-consent">
        <input type="checkbox" name="consent" value="yes" required />
        <span>
          I accept the <Link to="/newsletter-terms" target="_blank">terms and privacy notice</Link>. Give
          me the brochure and sign me up for the Digital Twilight newsletter. I can unsubscribe at any time.
        </span>
      </label>
      <input className="mp-signup-trap" type="text" name={TRAP} tabIndex="-1" autoComplete="off" aria-hidden="true" />
      <p className="mp-note">Your email is used only for the brochure and the newsletter. It is never sold or shared for advertising.</p>
      {status === 'error' && (
        <p className="mp-signup-error" role="alert">
          That didn't go through. {reason} Please email me at{" "}<a href="mailto:info@digital-twilight.com?subject=Brochure%20request">info@digital-twilight.com</a>.
        </p>
      )}
    </form>
  )
}
