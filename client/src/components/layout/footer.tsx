import { Link } from "wouter";
import { Bot, Twitter, Github, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-16">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <Bot className="h-6 w-6 text-blue-600 mr-2" />
              <h3 className="text-xl font-bold text-slate-900">AI Directory</h3>
            </div>
            <p className="text-slate-600 mb-4 max-w-md">
              Discover the best AI tools for your needs. From productivity to creativity, 
              find the perfect AI solution to enhance your workflow.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-slate-600">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-slate-600">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-slate-600">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">
              Categories
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/categories/productivity-and-workflows" className="text-slate-600 hover:text-blue-600">
                  Productivity
                </Link>
              </li>
              <li>
                <Link href="/categories/content-creation" className="text-slate-600 hover:text-blue-600">
                  Content Creation
                </Link>
              </li>
              <li>
                <Link href="/categories/creative-and-entertainment" className="text-slate-600 hover:text-blue-600">
                  Creative Tools
                </Link>
              </li>
              <li>
                <Link href="/categories/education-and-learning" className="text-slate-600 hover:text-blue-600">
                  Education
                </Link>
              </li>
              <li>
                <Link href="/categories/business-and-marketing" className="text-slate-600 hover:text-blue-600">
                  Business
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">
              Resources
            </h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-slate-600 hover:text-blue-600">Submit Tool</a></li>
              <li><a href="#" className="text-slate-600 hover:text-blue-600">API</a></li>
              <li><a href="#" className="text-slate-600 hover:text-blue-600">Blog</a></li>
              <li><a href="#" className="text-slate-600 hover:text-blue-600">Newsletter</a></li>
              <li><a href="#" className="text-slate-600 hover:text-blue-600">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-200 pt-8 mt-8">
          <p className="text-slate-500 text-center">
            &copy; 2024 AI Directory. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
